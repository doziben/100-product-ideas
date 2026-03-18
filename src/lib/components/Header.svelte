<header class="header">
	<div class="container header-inner">
		<a href="/" class="logo">
			<img src="/image.png" alt="Senja" class="logo-icon" />
			<span class="logo-text">100 Product Ideas</span>
			<span class="logo-badge">by Senja</span>
		</a>
	</div>
</header>

<style>
	.header {
		border-bottom: 1px solid var(--gray-200);
		background: var(--white);
		position: sticky;
		top: 0;
		z-index: 50;
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 60px;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 10px;
		text-decoration: none;
	}

	.logo-icon {
		width: 28px;
		height: 28px;
		object-fit: contain;
	}

	.logo-text {
		font-family: var(--font-heading);
		font-size: 18px;
		font-weight: 700;
		color: var(--gray-900);
	}

	.logo-badge {
		font-size: 12px;
		font-weight: 600;
		color: var(--primary-500);
		background: #eee0ff;
		padding: 3px 10px;
		border-radius: var(--radius-full);
	}
</style>
