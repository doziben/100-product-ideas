import type { TwitterAnalysis, UserPreferences } from '$lib/types';

export function buildAnalysisPrompt(tweets: string[], bio: string, handle: string): string {
	const tweetSample = tweets.slice(0, 40).join('\n---\n');

	return `You are an expert audience analyst. Analyze this Twitter/X account and extract insights about their niche, audience, and content patterns.

Account: @${handle}
Bio: ${bio || 'No bio available'}

Recent tweets:
${tweetSample}

Respond with a JSON object (no markdown, no code fences) with these exact fields:
{
  "niche": "A concise 2-5 word description of their primary niche",
  "topTopics": ["array of 5-8 specific topics they tweet about most"],
  "audienceInterests": ["array of 5-8 things their audience is likely interested in based on engagement patterns"],
  "engagementPatterns": ["array of 3-5 content types/formats that get the most engagement"]
}

Be specific and actionable. Don't be generic — tailor everything to THIS account's actual content.`;
}

export function buildGenerationPrompt(
	analysis: TwitterAnalysis,
	preferences: UserPreferences
): string {
	const formatFilter = preferences.formats.length > 0
		? `Focus on these product formats: ${preferences.formats.join(', ')}`
		: 'Include a diverse mix of product formats';

	const priceFilter = preferences.priceTiers.length > 0
		? `Focus on these price ranges: ${preferences.priceTiers.join(', ')}`
		: 'Include ideas across all price points';

	const complexityFilter = preferences.complexity.length > 0
		? `Focus on these complexity levels: ${preferences.complexity.join(', ')}`
		: 'Include ideas across all complexity levels';

	const context = preferences.additionalContext
		? `Additional context from the creator: "${preferences.additionalContext}"`
		: '';

	return `You are an expert product strategist and creator economy consultant. Generate exactly 100 product ideas for a Twitter/X creator.

## Creator Profile
- Handle: @${analysis.handle}
- Bio: ${analysis.bio}
- Followers: ${analysis.followerCount.toLocaleString()}
- Niche: ${analysis.niche}
- Top topics: ${analysis.topTopics.join(', ')}
- Audience interests: ${analysis.audienceInterests.join(', ')}
- Engagement patterns: ${analysis.engagementPatterns.join(', ')}

## Preferences
- ${formatFilter}
- ${priceFilter}
- ${complexityFilter}
${context}

## Instructions
Generate exactly 100 unique, specific product ideas. Each idea must be tailored to THIS creator's specific audience and niche — no generic ideas.

Output each idea as a single-line JSON object, one per line (JSON Lines format). No array brackets, no commas between lines, no markdown.

Each line must be a valid JSON object with these fields:
{"id":1,"name":"Product Name","description":"2-3 sentence specific description","format":"e.g. Online Course","category":"e.g. Productivity","priceTier":"e.g. $30–$99","suggestedPrice":"e.g. $49","complexity":"e.g. 1–2 weeks","timeToLaunch":"e.g. 2 weeks","whyItWorks":"1-2 sentences on why this works for their audience","socialProofStrategy":"How to collect testimonials for this product using Senja","validationStep":"One concrete step to validate demand before building"}

Categories should be diverse and relevant. Aim for 8-12 different categories across the 100 ideas.

Start generating now. Output only JSON lines, nothing else.`;
}
