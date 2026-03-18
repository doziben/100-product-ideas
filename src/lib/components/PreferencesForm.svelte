<script lang="ts">
	import type { TwitterAnalysis, UserPreferences } from '$lib/types';
	import { PRODUCT_FORMATS, PRICE_TIERS, COMPLEXITY_LEVELS } from '$lib/types';
	import Icon from '@iconify/svelte';

	interface Props {
		analysis: TwitterAnalysis;
		onsubmit: (prefs: UserPreferences) => void;
		loading?: boolean;
	}

	let { analysis, onsubmit, loading = false }: Props = $props();

	let selectedFormats = $state<string[]>([]);
	let selectedPriceTiers = $state<string[]>([]);
	let selectedComplexity = $state<string[]>([]);
	let additionalContext = $state('');

	function toggleItem(arr: string[], item: string): string[] {
		return arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
	}

	function submit(e?: SubmitEvent) {
		e?.preventDefault();
		onsubmit({
			formats: selectedFormats,
			priceTiers: selectedPriceTiers,
			complexity: selectedComplexity,
			additionalContext
		});
	}
</script>

<section class="preferences fade-in">
	<div class="container">
		<form class="prefs-content" onsubmit={submit}>
			<!-- Analysis Summary -->
			<article class="analysis-summary card">
				<div class="summary-header">
					<div>
						<h3 class="summary-handle">@{analysis.handle}</h3>
						<p class="summary-niche">{analysis.niche}</p>
					</div>
					{#if analysis.followerCount > 0}
						<span class="follower-count">{analysis.followerCount.toLocaleString()} followers</span>
					{/if}
				</div>
				<div class="summary-tags">
					{#each analysis.topTopics.slice(0, 6) as topic}
						<span class="summary-tag">{topic}</span>
					{/each}
				</div>
			</article>

			<h2 class="prefs-title">Customize your ideas</h2>
			<p class="prefs-subtitle">Select your preferences, or leave blank for a diverse mix of everything.</p>

			<!-- Formats -->
			<fieldset class="pref-group">
				<legend class="pref-label">Product formats</legend>
				<div class="chip-grid">
					{#each PRODUCT_FORMATS as format}
						<button
							type="button"
							class="chip"
							class:selected={selectedFormats.includes(format)}
							onclick={() => (selectedFormats = toggleItem(selectedFormats, format))}
						>
							{format}
						</button>
					{/each}
				</div>
			</fieldset>

			<!-- Price Tiers -->
			<fieldset class="pref-group">
				<legend class="pref-label">Price range</legend>
				<div class="chip-grid">
					{#each PRICE_TIERS as tier}
						<button
							type="button"
							class="chip"
							class:selected={selectedPriceTiers.includes(tier)}
							onclick={() => (selectedPriceTiers = toggleItem(selectedPriceTiers, tier))}
						>
							{tier}
						</button>
					{/each}
				</div>
			</fieldset>

			<!-- Complexity -->
			<fieldset class="pref-group">
				<legend class="pref-label">Time to build</legend>
				<div class="chip-grid">
					{#each COMPLEXITY_LEVELS as level}
						<button
							type="button"
							class="chip"
							class:selected={selectedComplexity.includes(level)}
							onclick={() => (selectedComplexity = toggleItem(selectedComplexity, level))}
						>
							{level}
						</button>
					{/each}
				</div>
			</fieldset>

			<!-- Additional Context -->
			<div class="pref-group">
				<label class="pref-label" for="context">Additional context <span class="optional">(optional)</span></label>
				<textarea
					id="context"
					bind:value={additionalContext}
					placeholder="e.g. I'm interested in building a course, I have experience with Notion templates, I want to focus on B2B..."
					rows="3"
					class="context-textarea"
				></textarea>
			</div>

			<div class="generate-btn-row">
				<div class="shimmer-btn-outer generate-btn">
					<div class="shimmer-beam"></div>
					<div class="shimmer-blur"></div>
					<button type="submit" class="shimmer-btn-inner" disabled={loading}>
						{#if loading}
							<Icon icon="ph:circle-notch-bold" width="20" class="spin-icon" />
							Generating...
						{:else}
							<Icon icon="ph:sparkle-bold" width="20" />
							Generate 100 Ideas
							<Icon icon="ph:arrow-right-bold" width="18" />
						{/if}
					</button>
				</div>
			</div>
		</form>
	</div>
</section>

<style>
	.preferences {
		padding: 48px 0;
	}

	.prefs-content {
		max-width: 640px;
		margin: 0 auto;
	}

	.analysis-summary {
		margin-bottom: 40px;
		background: #f5f3ff;
		border-color: var(--primary-50);
	}

	.summary-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: 16px;
	}

	.summary-handle {
		font-size: 18px;
		font-weight: 700;
		color: var(--gray-900);
	}

	.summary-niche {
		font-size: 15px;
		color: var(--primary-500);
		font-weight: 500;
		margin-top: 2px;
	}

	.follower-count {
		font-size: 13px;
		font-weight: 600;
		color: var(--gray-500);
		background: var(--white);
		padding: 4px 12px;
		border-radius: var(--radius-full);
	}

	.summary-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.summary-tag {
		font-size: 13px;
		color: var(--primary-500);
		background: var(--white);
		padding: 4px 12px;
		border-radius: var(--radius-full);
		font-weight: 500;
	}

	.prefs-title {
		font-size: 28px;
		font-weight: 700;
		color: var(--gray-900);
		margin-bottom: 8px;
	}

	.prefs-subtitle {
		font-size: 16px;
		color: var(--gray-500);
		margin-bottom: 36px;
	}

	.pref-group {
		margin-bottom: 28px;
		border: none;
		padding: 0;
	}

	.pref-label {
		display: block;
		font-size: 15px;
		font-weight: 600;
		color: var(--gray-700);
		margin-bottom: 12px;
	}

	.optional {
		font-weight: 400;
		color: var(--gray-400);
	}

	.chip-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.context-textarea {
		width: 100%;
		padding: 12px 16px;
		border: 1.5px solid var(--gray-200);
		border-radius: var(--radius-md);
		resize: vertical;
		color: var(--gray-800);
		line-height: 1.5;
		transition: border-color 0.15s ease;
	}

	.context-textarea:focus {
		outline: none;
		border-color: var(--primary-300);
		box-shadow: 0 0 0 3px rgba(103, 1, 230, 0.1);
	}

	.context-textarea::placeholder {
		color: var(--gray-400);
	}

	.generate-btn-row {
		margin-top: 24px;
		display: flex;
		justify-content: center;
	}

	.generate-btn {
		width: 100%;
	}

	.generate-btn :global(.shimmer-btn-inner) {
		width: 100%;
		font-size: 18px;
		padding: 16px 28px;
	}
</style>
