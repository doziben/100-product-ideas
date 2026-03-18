import type { RequestHandler } from './$types';
import { error } from '@sveltejs/kit';
import { buildGenerationPrompt } from '$lib/server/prompts';
import { streamText, convertToModelMessages, type UIMessage } from 'ai';
import gateway from '$lib/server/ai';
import { rateLimit } from '$lib/server/ratelimit';
import type { TwitterAnalysis, UserPreferences } from '$lib/types';

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	const ip = getClientAddress();
	const { allowed } = rateLimit(ip, { limit: 3, windowMs: 60_000 });
	if (!allowed) {
		throw error(429, 'Too many requests. Please wait a minute and try again.');
	}

	const body = await request.json();

	const analysis: TwitterAnalysis = body.analysis;
	const preferences: UserPreferences = body.preferences;
	const messages: UIMessage[] | undefined = body.messages;

	if (!analysis?.handle || !analysis?.niche) {
		throw error(400, 'Missing analysis data');
	}

	const prompt = buildGenerationPrompt(analysis, preferences);

	const result = streamText({
		model: gateway('anthropic/claude-sonnet-4-6'),
		system: prompt,
		messages: messages
			? convertToModelMessages(messages)
			: [{ role: 'user', content: 'Generate 100 product ideas' }],
		maxOutputTokens: 16000,
		temperature: 0.7
	});

	return result.toUIMessageStreamResponse();
};
