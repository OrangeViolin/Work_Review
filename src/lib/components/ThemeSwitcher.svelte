<script>
  import { onMount } from 'svelte';

  const themes = [
    { id: '', label: 'Golden', color: '#E8B84B', tip: '焦糖布丁' },
    { id: 'pink', label: 'Rose', color: '#FF9BB5', tip: '粉雾咖啡厅' },
    { id: 'mint', label: 'Matcha', color: '#7FC4A6', tip: '抹茶自习室' },
    { id: 'mocha', label: 'Mocha', color: '#B88860', tip: '奶茶拿铁' },
  ];

  let current = '';

  function applyTheme(id) {
    current = id;
    if (id) document.documentElement.setAttribute('data-theme', id);
    else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('paperTheme', id); } catch {}
  }

  onMount(() => {
    try {
      const saved = localStorage.getItem('paperTheme') || '';
      if (saved) applyTheme(saved);
    } catch {}
  });
</script>

<div class="theme-switcher" role="group" aria-label="纸质主题">
  {#each themes as t}
    <button
      type="button"
      class="theme-dot"
      class:active={current === t.id}
      style="background: {t.color};"
      title="{t.label} · {t.tip}"
      on:click={() => applyTheme(t.id)}
    >
      <span class="sr-only">{t.label}</span>
    </button>
  {/each}
</div>

<style>
  .theme-switcher {
    display: inline-flex;
    gap: 8px;
    padding: 6px 10px;
    border-radius: 999px;
    background: var(--t-card);
    border: 1.5px solid var(--t-border-light);
    box-shadow: var(--paper-shadow-sm);
  }
  .theme-dot {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 1.5px solid rgba(0, 0, 0, 0.08);
    cursor: pointer;
    padding: 0;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    position: relative;
  }
  .theme-dot:hover {
    transform: translateY(-1px) scale(1.1);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }
  .theme-dot.active {
    outline: 2px solid var(--t-accent);
    outline-offset: 2px;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
</style>
