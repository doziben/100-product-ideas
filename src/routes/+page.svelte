<script lang="ts">
	import { fly, fade } from 'svelte/transition';
	import { Chat } from '@ai-sdk/svelte';
	import { DefaultChatTransport } from 'ai';
	import type { WizardStep, TwitterAnalysis, UserPreferences, ProductIdea } from '$lib/types';
	import HeroSection from '$lib/components/HeroSection.svelte';
	import HandleInput from '$lib/components/HandleInput.svelte';
	import AnalyzingState from '$lib/components/AnalyzingState.svelte';
	import PreferencesForm from '$lib/components/PreferencesForm.svelte';
	import ResultsView from '$lib/components/ResultsView.svelte';

	let step = $state<WizardStep>('input');
	let handle = $state('');
	let analysis = $state<TwitterAnalysis | null>(null);
	let ideas = $state<ProductIdea[]>([]);
	let error = $state('');
	let isAnalyzing = $state(false);
	let isGenerating = $state(false);

	async function analyzeHandle(h: string) {
		handle = h;
		error = '';
		isAnalyzing = true;
		step = 'analyzing';
		window.scrollTo({ top: 0, behavior: 'smooth' });

		try {
			const res = await fetch('/api/analyze', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ handle: h })
			});

			if (!res.ok) {
				const data = await res.json().catch(() => ({ message: 'Something went wrong' }));
				throw new Error(data.message || `Error ${res.status}`);
			}

			analysis = await res.json();
			step = 'configure';
		} catch (e: unknown) {
			error = e instanceof Error ? e.message : 'Failed to analyze account';
			step = 'input';
		} finally {
			isAnalyzing = false;
		}
	}

	// Store current preferences for the chat transport
	let currentAnalysis = $state<TwitterAnalysis | null>(null);
	let currentPreferences = $state<UserPreferences | null>(null);

	const chat = new Chat({
		transport: new DefaultChatTransport({
			api: '/api/generate',
			prepareSendMessagesRequest: async ({ body }) => ({
				body: {
					...(body || {}),
					analysis: currentAnalysis,
					preferences: currentPreferences
				}
			})
		}),
		onFinish: () => {
			// Parse any remaining text in buffer
			parseRemainingBuffer();
			step = 'results';
			isGenerating = false;
		},
		onError: (err) => {
			error = err instanceof Error ? err.message : 'Failed to generate ideas';
			step = 'configure';
			isGenerating = false;
		}
	});

	// Watch for streaming text updates and parse JSON lines
	let lastParsedLength = 0;

	$effect(() => {
		const messages = chat.messages;
		if (!isGenerating || messages.length === 0) return;

		// Get the latest assistant message text
		const lastMsg = messages[messages.length - 1];
		if (lastMsg.role !== 'assistant') return;

		const fullText = lastMsg.parts
			?.filter((p): p is { type: 'text'; text: string } => p.type === 'text')
			.map((p) => p.text)
			.join('') || '';

		if (fullText.length <= lastParsedLength) return;

		const newText = fullText.slice(lastParsedLength);
		lastParsedLength = fullText.length;
		parseJsonLines(newText);
	});

	async function generateIdeas(preferences: UserPreferences) {
		if (!analysis) return;

		error = '';
		isGenerating = true;
		ideas = [];
		textBuffer = '';
		lastParsedLength = 0;
		step = 'generating';
		currentAnalysis = analysis;
		currentPreferences = preferences;

		// Scroll to top so the user sees the generating state
		window.scrollTo({ top: 0, behavior: 'smooth' });

		chat.sendMessage({ text: 'Generate 100 product ideas' });
	}

	// Scroll to results once the first idea appears
	let hasScrolledToResults = false;

	$effect(() => {
		if (ideas.length > 0 && !hasScrolledToResults) {
			hasScrolledToResults = true;
			// Small delay to let the DOM render
			requestAnimationFrame(() => {
				document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
			});
		}
		if (step === 'generating' && ideas.length === 0) {
			hasScrolledToResults = false;
		}
	});

	let textBuffer = '';

	function parseJsonLines(chunk: string) {
		textBuffer += chunk;

		const lines = textBuffer.split('\n');
		textBuffer = lines.pop() || '';

		for (const line of lines) {
			const trimmed = line.trim();
			if (!trimmed || trimmed.startsWith('```')) continue;

			try {
				const idea = JSON.parse(trimmed) as ProductIdea;
				if (idea.name && idea.description) {
					if (!idea.id) idea.id = ideas.length + 1;
					ideas = [...ideas, idea];
				}
			} catch {
				// Not a valid JSON line, skip
			}
		}
	}

	function parseRemainingBuffer() {
		if (textBuffer.trim()) {
			parseJsonLines('\n');
		}
	}
</script>

<svelte:head>
	<title>100 Product Ideas — Generate ideas from your Twitter audience | Senja</title>
</svelte:head>

{#key step}
	<div
		in:fly={{ y: 20, duration: 350, delay: 200 }}
		out:fade={{ duration: 150 }}
	>
		{#if step === 'input'}
			<HeroSection>
				<HandleInput onsubmit={analyzeHandle} loading={isAnalyzing} {error} />
			</HeroSection>
		{:else if step === 'analyzing'}
			<AnalyzingState {handle} />
		{:else if step === 'configure' && analysis}
			<PreferencesForm {analysis} onsubmit={generateIdeas} loading={isGenerating} />
		{:else if step === 'generating' || step === 'results'}
			<ResultsView {ideas} streaming={step === 'generating'} {handle} />
		{/if}
	</div>
{/key}
