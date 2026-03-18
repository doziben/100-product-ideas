<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';

	interface Props {
		handle: string;
	}

	let { handle }: Props = $props();

	const steps = [
		{ icon: 'ph:magnifying-glass-bold', text: 'Finding your Twitter profile...' },
		{ icon: 'ph:download-bold', text: 'Scraping your recent tweets...' },
		{ icon: 'ph:chart-line-up-bold', text: 'Analyzing engagement patterns...' },
		{ icon: 'ph:target-bold', text: 'Identifying your niche...' },
		{ icon: 'ph:users-bold', text: 'Understanding your audience...' },
		{ icon: 'ph:hash-bold', text: 'Extracting top topics...' },
		{ icon: 'ph:sparkle-bold', text: 'Almost there...' }
	];

	let messageIndex = $state(0);
	let progress = $state(0);

	onMount(() => {
		const msgInterval = setInterval(() => {
			if (messageIndex < steps.length - 1) {
				messageIndex++;
			}
		}, 4000);

		const progressInterval = setInterval(() => {
			if (progress < 90) {
				progress += Math.random() * 3 + 0.5;
				if (progress > 90) progress = 90;
			}
		}, 500);

		return () => {
			clearInterval(msgInterval);
			clearInterval(progressInterval);
		};
	});
</script>

<section class="analyzing fade-in">
	<div class="container">
		<div class="analyzing-content">
			<div class="pulse-ring">
				<Icon icon="ph:x-logo-bold" width="28" color="var(--primary-500)" />
			</div>
			<h2 class="analyzing-title">Analyzing @{handle}</h2>
			<p class="analyzing-message">
				<Icon icon={steps[messageIndex].icon} width="16" />
				{steps[messageIndex].text}
			</p>
			<div class="progress-bar">
				<div class="progress-fill" style="width: {progress}%"></div>
			</div>
			<p class="analyzing-note">This usually takes 30–60 seconds</p>
		</div>
	</div>
</section>

<style>
	.analyzing {
		padding: 80px 0;
		text-align: center;
	}

	.analyzing-content {
		max-width: 400px;
		margin: 0 auto;
	}

	.pulse-ring {
		width: 72px;
		height: 72px;
		border-radius: 50%;
		background: #eee0ff;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 28px;
		animation: pulse 2s ease-in-out infinite;
	}

	.analyzing-title {
		font-size: 24px;
		font-weight: 700;
		color: var(--gray-900);
		margin-bottom: 8px;
	}

	.analyzing-message {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		font-size: 16px;
		color: var(--gray-500);
		margin-bottom: 28px;
		min-height: 24px;
	}

	.progress-bar {
		height: 6px;
		background: var(--gray-100);
		border-radius: var(--radius-full);
		overflow: hidden;
		margin-bottom: 16px;
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--primary-500), var(--primary-light));
		border-radius: var(--radius-full);
		transition: width 0.5s ease;
	}

	.analyzing-note {
		font-size: 13px;
		color: var(--gray-400);
	}
</style>
