<script lang="ts">
	import Icon from '@iconify/svelte';

	interface Props {
		onsubmit: (handle: string) => void;
		loading?: boolean;
		error?: string;
	}

	let { onsubmit, loading = false, error = '' }: Props = $props();
	let handle = $state('');

	function submit(e?: SubmitEvent) {
		e?.preventDefault();
		const clean = handle.trim().replace(/^@/, '');
		if (!clean) return;
		if (!/^[a-zA-Z0-9_]{1,15}$/.test(clean)) {
			return;
		}
		onsubmit(clean);
	}

	let isValid = $derived(handle.trim().replace(/^@/, '').length > 0);
</script>

<form class="handle-input-wrapper" onsubmit={submit}>
	<div class="input-group" class:has-error={!!error}>
		<label for="handle-input" class="prefix">@</label>
		<input
			id="handle-input"
			type="text"
			bind:value={handle}
			placeholder="yourhandle"
			disabled={loading}
			class="handle-input"
			autocomplete="off"
			spellcheck="false"
		/>
		<div class="shimmer-btn-outer">
			<div class="shimmer-beam"></div>
			<div class="shimmer-blur"></div>
			<button
				type="submit"
				class="shimmer-btn-inner"
				disabled={loading || !isValid}
			>
				{#if loading}
					<Icon icon="ph:circle-notch-bold" width="18" class="spin-icon" />
					Analyzing...
				{:else}
					Analyze My Audience
					<Icon icon="ph:arrow-right-bold" width="16" />
				{/if}
			</button>
		</div>
	</div>
	{#if error}
		<p class="error-message" role="alert">
			<Icon icon="ph:warning-circle-bold" width="16" />
			{error}
		</p>
	{/if}
</form>

<style>
	form.handle-input-wrapper {
		max-width: 560px;
		margin: 0 auto;
	}

	.input-group {
		display: flex;
		align-items: center;
		background: var(--white);
		border: 2px solid var(--gray-200);
		border-radius: 22px;
		padding: 5px 5px 5px 20px;
		transition: border-color 0.2s ease, box-shadow 0.2s ease;
	}

	.input-group:focus-within {
		border-color: var(--primary-100);
		box-shadow: 0 0 0 4px rgba(103, 1, 230, 0.06);
	}

	.input-group.has-error {
		border-color: var(--red-500);
	}

	.prefix {
		font-size: 17px;
		font-weight: 600;
		color: var(--gray-400);
		user-select: none;
	}

	.handle-input {
		flex: 1;
		border: none;
		outline: none;
		background: none;
		font-size: 17px;
		font-weight: 500;
		color: var(--gray-800);
		padding: 14px 8px;
		min-width: 0;
	}

	.handle-input::placeholder {
		color: var(--gray-300);
	}

	:global(.spin-icon) {
		animation: spin 0.8s linear infinite;
	}

	.error-message {
		display: flex;
		align-items: center;
		gap: 6px;
		margin-top: 10px;
		font-size: 14px;
		color: var(--red-500);
	}

	@media (max-width: 520px) {
		.input-group {
			flex-direction: column;
			padding: 10px;
			gap: 6px;
			border-radius: 16px;
		}

		.prefix {
			display: none;
		}

		.handle-input {
			width: 100%;
			text-align: center;
			padding: 10px;
		}

		:global(.shimmer-btn-outer) {
			width: 100%;
		}

		:global(.shimmer-btn-inner) {
			width: 100%;
		}
	}
</style>
