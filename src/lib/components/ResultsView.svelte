<script lang="ts">
  import type { ProductIdea } from "$lib/types";
  import IdeaCard from "./IdeaCard.svelte";
  import Icon from "@iconify/svelte";

  interface Props {
    ideas: ProductIdea[];
    streaming?: boolean;
    handle: string;
  }

  let { ideas, streaming = false, handle }: Props = $props();

  let filterFormat = $state("all");
  let filterPrice = $state("all");
  let filterComplexity = $state("all");

  let formats = $derived([...new Set(ideas.map((i) => i.format))].sort());
  let priceTiers = $derived([...new Set(ideas.map((i) => i.priceTier))].sort());
  let complexities = $derived(
    [...new Set(ideas.map((i) => i.complexity))].sort()
  );

  let categories = $derived([...new Set(ideas.map((i) => i.category))].sort());

  let filteredIdeas = $derived(
    ideas.filter((idea) => {
      if (filterFormat !== "all" && idea.format !== filterFormat) return false;
      if (filterPrice !== "all" && idea.priceTier !== filterPrice) return false;
      if (filterComplexity !== "all" && idea.complexity !== filterComplexity)
        return false;
      return true;
    })
  );

  let groupedByCategory = $derived(() => {
    const map = new Map<string, ProductIdea[]>();
    for (const idea of filteredIdeas) {
      const list = map.get(idea.category) || [];
      list.push(idea);
      map.set(idea.category, list);
    }
    return map;
  });
</script>

<section class="results fade-in">
  <div class="container" id="results">
    <!-- Header -->
    <div class="results-header">
      <div>
        <h2 class="results-title">
          {#if streaming}
            Generating ideas for @{handle}...
          {:else}
            {ideas.length} Product Ideas for @{handle}
          {/if}
        </h2>
        {#if streaming}
          <p class="results-count">Generated {ideas.length} of 100 ideas...</p>
        {:else}
          <p class="results-count">{filteredIdeas.length} ideas shown</p>
        {/if}
      </div>
    </div>

    <!-- Filters -->
    {#if !streaming && ideas.length > 0}
      <div class="filters">
        <div class="filter">
          <label for="filter-format">Format</label>
          <select
            id="filter-format"
            bind:value={filterFormat}
            class="filter-select"
          >
            <option value="all">All formats</option>
            {#each formats as f}
              <option value={f}>{f}</option>
            {/each}
          </select>
        </div>

        <div class="filter">
          <label for="filter-price">Price</label>
          <select
            id="filter-price"
            bind:value={filterPrice}
            class="filter-select"
          >
            <option value="all">All prices</option>
            {#each priceTiers as p}
              <option value={p}>{p}</option>
            {/each}
          </select>
        </div>

        <div class="filter">
          <label for="filter-complexity">Complexity</label>
          <select
            id="filter-complexity"
            bind:value={filterComplexity}
            class="filter-select"
          >
            <option value="all">All levels</option>
            {#each complexities as c}
              <option value={c}>{c}</option>
            {/each}
          </select>
        </div>
      </div>
    {/if}

    <!-- Streaming progress bar -->
    {#if streaming}
      <div class="stream-progress">
        <div class="progress-bar">
          <div class="progress-fill" style="width: {ideas.length}%"></div>
        </div>
      </div>
    {/if}

    <!-- Ideas Grid -->
    <div class="ideas-grid">
      {#each filteredIdeas as idea (idea.id)}
        <div
          class="idea-item slide-up"
          style="animation-delay: {Math.min(idea.id * 20, 400)}ms"
        >
          <IdeaCard {idea} />
        </div>
      {/each}
    </div>

    {#if !streaming && filteredIdeas.length === 0 && ideas.length > 0}
      <div class="no-results">
        <Icon icon="ph:funnel-bold" width="32" color="var(--gray-300)" />
        <p>No ideas match your current filters.</p>
        <button
          class="btn btn-secondary"
          onclick={() => {
            filterFormat = "all";
            filterPrice = "all";
            filterComplexity = "all";
          }}
        >
          <Icon icon="ph:x-bold" width="14" />
          Clear filters
        </button>
      </div>
    {/if}
  </div>
</section>

<style>
  .results {
    padding: 48px 0;
  }

  .results-header {
    margin-bottom: 24px;
  }

  .results-title {
    font-size: 28px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 4px;
  }

  .results-count {
    font-size: 15px;
    color: var(--gray-500);
  }

  .filters {
    display: flex;
    gap: 16px;
    margin-bottom: 32px;
    flex-wrap: wrap;
  }

  .filter {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .filter label {
    font-size: 12px;
    font-weight: 600;
    color: var(--gray-500);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .filter-select {
    padding: 8px 12px;
    border: 1.5px solid var(--gray-200);
    border-radius: var(--radius-md);
    background: var(--white);
    color: var(--gray-700);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    min-width: 160px;
  }

  .filter-select:focus {
    outline: none;
    border-color: var(--primary-300);
  }

  .stream-progress {
    margin-bottom: 32px;
  }

  .progress-bar {
    height: 4px;
    background: var(--gray-100);
    border-radius: var(--radius-full);
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(
      90deg,
      var(--primary-500),
      var(--primary-light)
    );
    border-radius: var(--radius-full);
    transition: width 0.3s ease;
  }

  .ideas-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .no-results {
    text-align: center;
    padding: 48px 0;
    color: var(--gray-500);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  @media (max-width: 768px) {
    .ideas-grid {
      grid-template-columns: 1fr;
    }

    .filters {
      flex-direction: column;
    }

    .filter-select {
      min-width: unset;
      width: 100%;
    }
  }
</style>
