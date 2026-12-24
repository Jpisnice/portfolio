<script lang="ts">
  const words = ['TypeScript', 'Rust', 'Python', 'Go', 'MCP', 'Next.js', 'SvelteKit', 'Docker'];
</script>
<div class="marquee" aria-label={words.join(', ')}><div class="track" aria-hidden="true">{#each [...words, ...words] as w}<span>{w}</span>{/each}</div></div>
