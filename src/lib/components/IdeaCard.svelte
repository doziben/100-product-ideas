<script lang="ts">
	import type { ProductIdea } from '$lib/types';
	import Icon from '@iconify/svelte';

	interface Props {
		idea: ProductIdea;
	}

	let { idea }: Props = $props();
	let expanded = $state(false);
</script>

<div class="idea-card card" class:expanded>
	<div class="card-header">
		<div class="card-badges">
			<span class="badge format-badge">{idea.format}</span>
			<span class="badge price-badge">{idea.suggestedPrice}</span>
		</div>
		<span class="card-id">#{idea.id}</span>
	</div>

	<h3 class="card-title">{idea.name}</h3>
	<p class="card-description">{idea.description}</p>

	<div class="card-meta">
		<span class="meta-item" title="Time to launch">
			<Icon icon="ph:clock-bold" width="14" />
			{idea.timeToLaunch}
		</span>
		<span class="meta-item" title="Category">
			<Icon icon="ph:tag-bold" width="14" />
			{idea.category}
		</span>
	</div>

	{#if expanded}
		<div class="card-details fade-in">
			<div class="detail-section">
				<h4><Icon icon="ph:lightbulb-bold" width="14" /> Why it works</h4>
				<p>{idea.whyItWorks}</p>
			</div>
			<div class="detail-section">
				<h4><Icon icon="ph:chat-circle-text-bold" width="14" /> Social proof strategy</h4>
				<p>{idea.socialProofStrategy}</p>
			</div>
			<div class="detail-section">
				<h4><Icon icon="ph:check-circle-bold" width="14" /> Validation step</h4>
				<p>{idea.validationStep}</p>
			</div>
		</div>
	{/if}

	<button class="expand-btn" onclick={() => (expanded = !expanded)}>
		{expanded ? 'Show less' : 'Show more'}
		<Icon icon={expanded ? 'ph:caret-up-bold' : 'ph:caret-down-bold'} width="14" />
	</button>
</div>

<style>
	.idea-card {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.card-badges {
		display: flex;
		gap: 6px;
	}

	.format-badge {
		background: #eee0ff;
		color: var(--primary-500);
		font-size: 12px;
		padding: 3px 10px;
	}

	.price-badge {
		background: var(--green-500);
		color: var(--white);
		font-size: 12px;
		padding: 3px 10px;
	}

	.card-id {
		font-size: 13px;
		color: var(--gray-400);
		font-weight: 500;
	}

	.card-title {
		font-size: 17px;
		font-weight: 700;
		color: var(--gray-900);
		line-height: 1.3;
	}

	.card-description {
		font-size: 14px;
		color: var(--gray-600);
		line-height: 1.6;
	}

	.card-meta {
		display: flex;
		gap: 16px;
	}

	.meta-item {
		display: flex;
		align-items: center;
		gap: 5px;
		font-size: 13px;
		color: var(--gray-400);
	}

	.card-details {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding-top: 12px;
		border-top: 1px solid var(--gray-100);
	}

	.detail-section h4 {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: 13px;
		font-weight: 600;
		color: var(--gray-500);
		text-transform: uppercase;
		letter-spacing: 0.03em;
		margin-bottom: 4px;
	}

	.detail-section p {
		font-size: 14px;
		color: var(--gray-700);
		line-height: 1.6;
	}

	.expand-btn {
		display: flex;
		align-items: center;
		gap: 4px;
		font-size: 13px;
		font-weight: 600;
		color: var(--primary-500);
		align-self: flex-start;
		padding: 4px 0;
	}

	.expand-btn:hover {
		color: var(--primary-600);
	}
</style>
