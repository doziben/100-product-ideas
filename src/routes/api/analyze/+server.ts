import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { scrapeTweets } from '$lib/server/apify';
import { buildAnalysisPrompt } from '$lib/server/prompts';
import { generateText } from 'ai';
import gateway from '$lib/server/ai';
import { rateLimit } from '$lib/server/ratelimit';
import type { TwitterAnalysis } from '$lib/types';

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	const ip = getClientAddress();
	const { allowed } = rateLimit(ip, { limit: 5, windowMs: 60_000 });
	if (!allowed) {
		throw error(429, 'Too many requests. Please wait a minute and try again.');
	}

	const body = await request.json();
	const handle = body.handle?.trim()?.replace(/^@/, '');

	if (!handle || !/^[a-zA-Z0-9_]{1,15}$/.test(handle)) {
		throw error(400, 'Please enter a valid Twitter/X handle');
	}

	let scraped;
	try {
		scraped = await scrapeTweets(handle);
	} catch (e: unknown) {
		const message = e instanceof Error ? e.message : 'Failed to fetch tweets';
		if (message.includes('No tweets found')) {
			throw error(404, message);
		}
		throw error(500, message);
	}

	const prompt = buildAnalysisPrompt(scraped.tweets, scraped.bio, handle);

	const { text } = await generateText({
		model: gateway('anthropic/claude-sonnet-4-6'),
		prompt,
		maxOutputTokens: 1024,
		temperature: 0.3
	});

	let parsed;
	try {
		parsed = JSON.parse(text);
	} catch {
		const match = text.match(/\{[\s\S]*\}/);
		if (match) {
			parsed = JSON.parse(match[0]);
		} else {
			throw error(500, 'Failed to parse AI analysis');
		}
	}

	const analysis: TwitterAnalysis = {
		handle,
		bio: scraped.bio,
		followerCount: scraped.followerCount,
		niche: parsed.niche || 'General',
		topTopics: parsed.topTopics || [],
		audienceInterests: parsed.audienceInterests || [],
		engagementPatterns: parsed.engagementPatterns || []
	};

	return json(analysis);
};
