export type WizardStep = 'input' | 'analyzing' | 'configure' | 'generating' | 'results';

export interface TwitterAnalysis {
	handle: string;
	bio: string;
	followerCount: number;
	niche: string;
	topTopics: string[];
	audienceInterests: string[];
	engagementPatterns: string[];
}

export interface UserPreferences {
	formats: string[];
	priceTiers: string[];
	complexity: string[];
	additionalContext: string;
}

export interface ProductIdea {
	id: number;
	name: string;
	description: string;
	format: string;
	category: string;
	priceTier: string;
	suggestedPrice: string;
	complexity: string;
	timeToLaunch: string;
	whyItWorks: string;
	socialProofStrategy: string;
	validationStep: string;
}

export const PRODUCT_FORMATS = [
	'Digital Download',
	'Online Course',
	'Template / Toolkit',
	'Newsletter',
	'Community',
	'Coaching / Consulting',
	'SaaS Tool',
	'E-book / Guide',
	'Membership',
	'Workshop / Webinar'
] as const;

export const PRICE_TIERS = [
	'Free / Lead Magnet',
	'$1–$29',
	'$30–$99',
	'$100–$299',
	'$300–$999',
	'$1000+'
] as const;

export const COMPLEXITY_LEVELS = [
	'Weekend project',
	'1–2 weeks',
	'1 month',
	'2–3 months',
	'6+ months'
] as const;
