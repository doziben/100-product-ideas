<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "@iconify/svelte";

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<section class="hero">
  <div class="container">
    <div class="hero-content">
      <p class="eyebrow">Free tool to find your next product idea</p>
      <h1 class="hero-title">
        Generate 100 Product Ideas Based on Your Twitter/X Audience
      </h1>
      <p class="hero-subtitle">
        You already have an audience. This tool analyses your Twitter presence
        to generate 100 specific product ideas your followers would actually pay
        for.
      </p>
      <div class="hero-input">
        {@render children()}
      </div>
      <ul class="value-props" role="list">
        <li class="prop">
          <Icon icon="ph:check" width="20" color="var(--green-500)" />
          <span>Ideas tailored to <strong>your</strong> audience</span>
        </li>
        <li class="prop">
          <Icon icon="ph:check" width="20" color="var(--green-500)" />
          <span>Every price point, $9 to $999+</span>
        </li>
        <li class="prop">
          <Icon icon="ph:check" width="20" color="var(--green-500)" />
          <span>Social proof strategy included</span>
        </li>
      </ul>
    </div>
  </div>
</section>

<style>
  .hero {
    padding: 64px 0 48px;
    text-align: center;
  }

  .hero-content {
    max-width: 640px;
    margin: 0 auto;
  }

  .eyebrow {
    font-family: var(--font-accent);
    font-size: 24px;
    font-weight: 700;
    color: rgba(103, 1, 230, 0.6);
    letter-spacing: 0.3px;
    line-height: 1.2;
    margin-bottom: 16px;
  }

  .hero-title {
    font-size: 42px;
    font-weight: 800;
    line-height: 1.15;
    color: var(--gray-900);
    margin-bottom: 16px;
    letter-spacing: -0.02em;
  }

  .hero-subtitle {
    font-size: 18px;
    color: var(--gray-500);
    line-height: 1.6;
    margin-bottom: 36px;
  }

  .hero-input {
    margin-bottom: 40px;
  }

  .value-props {
    display: flex;
    justify-content: center;
    gap: 32px;
    flex-wrap: wrap;
  }

  .prop {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--gray-600);
  }

  .value-props {
    list-style: none;
  }

  @media (max-width: 640px) {
    .hero {
      padding: 40px 0 32px;
    }

    .hero-title {
      font-size: 30px;
    }

    .hero-subtitle {
      font-size: 16px;
    }

    .value-props {
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
  }
</style>
