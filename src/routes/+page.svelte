<script lang="ts">
  import { onMount } from 'svelte';
  import { initMotion } from '#lib/motion';
  import { profile } from '#lib/content.ts';
  import Hero from '#lib/components/Hero.svelte';
  import Marquee from '#lib/components/Marquee.svelte';
  import About from '#lib/components/About.svelte';
  import Work from '#lib/components/Work.svelte';
  import Journey from '#lib/components/Journey.svelte';
  import Toolkit from '#lib/components/Toolkit.svelte';
  import Contact from '#lib/components/Contact.svelte';

  let root: HTMLElement;
  onMount(() => initMotion(root));
</script>

<svelte:head><title>{profile.name}</title></svelte:head>

<main bind:this={root}>
  <Hero /><Marquee /><About /><Work /><Journey /><Toolkit /><Contact />
</main>
