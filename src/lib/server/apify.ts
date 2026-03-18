import { APIFY_API_TOKEN } from '$env/static/private';

interface ApifyTweet {
	full_text?: string;
	text?: string;
	favorite_count?: number;
	retweet_count?: number;
	reply_count?: number;
	user?: {
		name?: string;
		description?: string;
		followers_count?: number;
		friends_count?: number;
	};
}

export interface ScrapedData {
	tweets: string[];
	bio: string;
	followerCount: number;
	displayName: string;
}

export async function scrapeTweets(handle: string): Promise<ScrapedData> {
	const cleanHandle = handle.replace(/^@/, '').trim();

	if (!cleanHandle || !/^[a-zA-Z0-9_]{1,15}$/.test(cleanHandle)) {
		throw new Error('Invalid Twitter handle format');
	}

	const response = await fetch(
		`https://api.apify.com/v2/acts/apidojo~tweet-scraper/run-sync-get-dataset-items?token=${APIFY_API_TOKEN}&timeout=120`,
		{
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				startUrls: [`https://twitter.com/${cleanHandle}`],
				maxItems: 50,
				sort: 'Latest'
			})
		}
	);

	if (!response.ok) {
		const text = await response.text();
		console.error('Apify error:', response.status, text);
		throw new Error(`Failed to scrape tweets (status ${response.status})`);
	}

	const data: ApifyTweet[] = await response.json();

	if (!data || data.length === 0) {
		throw new Error('No tweets found. The account may be private or does not exist.');
	}

	const tweets = data
		.map((t) => t.full_text || t.text || '')
		.filter(Boolean);

	const userInfo = data[0]?.user;

	return {
		tweets,
		bio: userInfo?.description || '',
		followerCount: userInfo?.followers_count || 0,
		displayName: userInfo?.name || cleanHandle
	};
}
