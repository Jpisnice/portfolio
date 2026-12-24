<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { projects, profile } from '#lib/content.ts';

  // One motif per project, in the same order as content.ts
  const rows = [['React', 'Svelte 5', 'Vue', 'React Native'], [], ['PostgreSQL', 'MySQL', 'Redis']];
  const notes = [2, 5, 9, 12, 4, 8, 11, 1, 7, 10, 3, 6];
  let stage: HTMLElement;

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(stage);
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', roomy: '(min-width: 900px) and (min-height: 650px)' }, (ctx) => {
      const { motion, roomy } = ctx.conditions!;
      if (!motion) return;
      const cards = gsap.utils.toArray<HTMLElement>('.wcard');
      const bits = (card: HTMLElement) => card.querySelectorAll('.bit');
      const from = { x: 60, autoAlpha: 0 };
      const to = { x: 0, autoAlpha: 1, stagger: 0.05 };

      // Small screens: cards flow normally, each motif plays once
      if (!roomy) {
        cards.forEach((card) =>
          gsap.fromTo(bits(card), from, { ...to, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 70%', once: true } })
        );
        return;
      }

      // Large screens: one pinned stage, one scrubbed timeline
      stage.classList.add('pinned');
      gsap.set(cards.slice(1), { yPercent: 115 });
      gsap.fromTo(bits(cards[0]), from, { ...to, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: stage, start: 'top 60%', once: true } });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: stage, start: 'top top', end: () => `+=${(cards.length - 1) * window.innerHeight * 1.2}`, pin: true, scrub: 0.5, invalidateOnRefresh: true }
      });
      tl.addLabel('card0').to({}, { duration: 0.4 });
      cards.slice(1).forEach((card, i) => {
        tl.to(card, { yPercent: 0, duration: 1 })
          .to(cards[i], { scale: 0.94, y: -24, transformOrigin: 'top center', duration: 1 }, '<')
          .fromTo(bits(card), from, { ...to, duration: 0.4 }, '-=0.35')
          .addLabel(`card${i + 1}`)
          .to({}, { duration: 0.4 });
      });

      // Keyboard users: bring the focused card into view
      stage.onfocusin = (e) => {
        const i = cards.indexOf((e.target as HTMLElement).closest<HTMLElement>('.wcard')!);
        if (i >= 0) window.scrollTo(0, tl.scrollTrigger!.labelToScroll(`card${i}`));
      };
      return () => { stage.classList.remove('pinned'); stage.onfocusin = null; };
    });
    return () => mm.revert();
  });
</script>
<section class="pad" id="work">
  <h2 class="display" data-lines>Selected work</h2>
  <div class="stage" bind:this={stage}>
    {#each projects as p, i}
      <article class="wcard">
        <div class="wface" style="background:{p.bg};color:{p.ink}">
          <div>
            <h3 class="display">{p.title}</h3>
            <p class="lead">{p.problem}</p><p>{p.built}</p>
            <p><a class="ghost" href={p.link} data-magnetic>View on GitHub</a></p>
          </div>
          <div class="motif" aria-hidden="true">
            {#if rows[i]?.length}
              {#each rows[i] as r}<span class="bit row-bit">{r}</span>{/each}
            {:else}
              <div class="roll">{#each notes as n, k}<i class="bit" style="grid-column:{n} / span 2;grid-row:{k + 1}"></i>{/each}</div>
            {/if}
          </div>
        </div>
      </article>
    {/each}
  </div>
  <ul class="more">{#each profile.more as [name, text, url]}<li><a href={url}><span class="display">{name}</span><span>{text}</span></a></li>{/each}</ul>
</section>

<style>
  .wcard { margin-bottom: 2rem; }
  .wface { box-sizing: border-box; min-height: 70svh; padding: 5vw; border-radius: 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
  h3 { font-size: clamp(2.2rem, min(5vw, 9vh), 5rem); margin: 0; }
  p { max-width: 46ch; }
  .lead { font-weight: 600; font-size: 1.35rem; }
  .stage:global(.pinned) { position: relative; height: 100svh; overflow: clip; }
  .stage:global(.pinned) .wcard { position: absolute; inset: 6vh 0 4vh; margin: 0; }
  .stage:global(.pinned) .wface { height: 100%; min-height: 0; padding-block: 3vw; }
  @media (max-width: 899px) { .wface { grid-template-columns: 1fr; gap: 1.5rem; } }
</style>