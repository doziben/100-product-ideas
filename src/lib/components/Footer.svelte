<script lang="ts">
	import Icon from '@iconify/svelte';
</script>

<footer class="footer">
	<div class="container footer-inner">
		<div class="cta">
			<p class="cta-text">Ready to launch your product?</p>
			<p class="cta-sub">Collect testimonials from day one with <a href="https://senja.io?utm_source=100ideas&utm_medium=tool" target="_blank" rel="noopener">Senja</a> — the easiest way to collect, manage, and share social proof.</p>
			<a
				href="https://senja.io?utm_source=100ideas&utm_medium=tool"
				target="_blank"
				rel="noopener"
				class="shimmer-btn-outer footer-cta-btn"
			>
				<div class="shimmer-beam"></div>
				<div class="shimmer-blur"></div>
				<span class="shimmer-btn-inner">
					Try Senja for free
					<Icon icon="ph:arrow-right-bold" width="16" />
				</span>
			</a>
		</div>
		<div class="footer-bottom">
			<span class="copyright">
				<img src="/image.png" alt="Senja" class="footer-logo" />
				A free tool by <a href="https://senja.io?utm_source=100ideas&utm_medium=tool" target="_blank" rel="noopener">Senja</a>
			</span>
		</div>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--gray-200);
		padding: 48px 0 24px;
		margin-top: 80px;
		background: var(--gray-50);
	}

	.footer-inner {
		text-align: center;
	}

	.cta {
		max-width: 480px;
		margin: 0 auto 32px;
	}

	.cta-text {
		font-size: 20px;
		font-weight: 700;
		color: var(--gray-900);
		margin-bottom: 8px;
	}

	.cta-sub {
		font-size: 15px;
		color: var(--gray-500);
		line-height: 1.6;
		margin-bottom: 20px;
	}

	.footer-cta-btn {
		text-decoration: none;
	}

	.footer-cta-btn :global(.shimmer-btn-inner) {
		font-size: 15px;
		padding: 12px 24px;
	}

	.footer-bottom {
		padding-top: 24px;
		border-top: 1px solid var(--gray-200);
	}

	.copyright {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-size: 13px;
		color: var(--gray-400);
	}

	.footer-logo {
		width: 16px;
		height: 16px;
		object-fit: contain;
	}
</style>
