<script lang="ts">
  import 'lenis/dist/lenis.css';
  import '#lib/theme.css';
  let { children } = $props();
</script>

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..900&family=Geist:wght@400;600&display=swap" rel="stylesheet" />
</svelte:head>

{@render children()}
