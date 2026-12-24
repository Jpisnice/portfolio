<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { SplitText } from 'gsap/SplitText';
  import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
  import { projects, profile } from '#lib/content.ts';
  import ProjectScene from './ProjectScene.svelte';

  let stage: HTMLElement;

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
    const mm = gsap.matchMedia(stage);
    let dead = false;

    document.fonts.ready.then(() => {
      if (dead) return;
      mm.add({ motion: '(prefers-reduced-motion: no-preference)', roomy: '(min-width: 900px) and (min-height: 700px)' }, (ctx) => {
        const { motion, roomy } = ctx.conditions!;
        if (!motion) return;
        const cards = gsap.utils.toArray<HTMLElement>('.wcard');

        // Each card tells itself in the same order: name, hook, proof, demo
        const tell = (card: HTMLElement) => {
          const all = gsap.utils.selector(card);
          const title = SplitText.create(all('h3'), { type: 'words,chars', mask: 'chars' });
          const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.5 } })
            .from(title.chars, { yPercent: 110, stagger: 0.02 })
            .from(all('.copy'), { y: 30, autoAlpha: 0, stagger: 0.12 }, '<0.2')
            .from(all('.fact'), { yPercent: 60, autoAlpha: 0, stagger: 0.1 }, '<0.2')
            .from(all('.step'), { y: 20, scale: 0.85, autoAlpha: 0, stagger: 0.09, ease: 'back.out(1.6)' }, '<');
          const walk = all('.walk');
          if (walk.length) tl.from(walk, { drawSVG: 0, duration: 0.8 });
          return tl;
        };

        if (!roomy) {
          cards.forEach((card) => ScrollTrigger.create({ trigger: card, start: 'top 70%', once: true, animation: tell(card).pause() }));
          return;
        }

        stage.classList.add('pinned');
        gsap.set(cards.slice(1), { yPercent: 115 });
        ScrollTrigger.create({ trigger: stage, start: 'top 60%', once: true, animation: tell(cards[0]).pause() });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: stage, start: 'top top', end: () => `+=${(cards.length - 1) * window.innerHeight * 1.5}`, pin: true, scrub: 0.6, invalidateOnRefresh: true }
        });
        tl.addLabel('card0').to({}, { duration: 0.6 });
        cards.slice(1).forEach((card, i) => {
          tl.to(card, { yPercent: 0, duration: 1.2, ease: 'power2.inOut' })
            .to(cards[i], { scale: 0.94, y: -24, rotate: i % 2 ? 1.5 : -1.5, transformOrigin: 'top center', duration: 1.2 }, '<')
            .add(tell(card), '-=0.6')
            .addLabel(`card${i + 1}`)
            .to({}, { duration: 0.6 });
        });
        gsap.utils.toArray<HTMLElement>('.seg i').forEach((seg, i) =>
          tl.fromTo(seg, { scaleX: i ? 0 : 1 }, { scaleX: 1, duration: 0.6 }, i ? `card${i}-=1` : 0)
        );

        stage.onfocusin = (e) => {
          const i = cards.indexOf((e.target as HTMLElement).closest<HTMLElement>('.wcard')!);
          if (i >= 0) window.scrollTo(0, tl.scrollTrigger!.labelToScroll(`card${i}`));
        };
        return () => { stage.classList.remove('pinned'); stage.onfocusin = null; };
      });
    });
    return () => { dead = true; mm.revert(); };
  });
</script>
<section class="pad" id="work">
  <h2 class="display" data-lines>Selected work</h2>
  <div class="stage" bind:this={stage}>
    {#each projects as p}
      <article class="wcard">
        <div class="wface" style="background:{p.bg};color:{p.ink}">
          <div>
            <h3 class="display">{p.title}</h3>
            <p class="lead copy">{p.hook}</p>
            <p class="copy">{p.text}</p>
            <div class="facts">{#each p.facts as [v, label]}<p class="fact"><strong class="display">{v}</strong>{label}</p>{/each}</div>
            <p class="copy"><a class="ghost" href={p.link} data-magnetic>{p.link.includes('github') ? 'View on GitHub' : 'Play it'}</a></p>
          </div>
          <ProjectScene id={p.id} />
        </div>
      </article>
    {/each}
    <div class="segs" aria-hidden="true">{#each projects as _}<span class="seg"><i></i></span>{/each}</div>
  </div>
  <ul class="more">{#each profile.more as [name, text, url]}<li><a href={url}><span class="display">{name}</span><span>{text}</span></a></li>{/each}</ul>
</section>

<style>
  .wcard { margin-bottom: 2rem; }
  .wface { box-sizing: border-box; min-height: 70svh; padding: 5vw; border-radius: 2rem; display: grid; grid-template-columns: 3fr 2fr; gap: 4vw; align-items: center; }
  h3 { font-size: clamp(2.2rem, min(5vw, 9vh), 5rem); margin: 0; }
  p { max-width: 46ch; }
  .lead { font-weight: 600; font-size: 1.35rem; }
  .stage:global(.pinned) { position: relative; height: 100svh; overflow: clip; }
  .stage:global(.pinned) .wcard { position: absolute; inset: 6vh 0 4vh; margin: 0; }
  .stage:global(.pinned) .wface { height: 100%; min-height: 0; padding-block: 3vw; }
  @media (max-width: 899px) { .wface { grid-template-columns: 1fr; gap: 1.5rem; } }
  .facts { display: flex; flex-wrap: wrap; gap: 1rem 2.5rem; }
  .fact { margin: 0; font-size: .95rem; max-width: 16ch; }
  .fact strong { display: block; font-size: clamp(2rem, min(3.6vw, 6vh), 3.6rem); }
  .segs { display: none; }
  .stage:global(.pinned) .segs { display: flex; gap: .5rem; position: absolute; inset: auto 0 1vh; }
  .seg { flex: 1; height: 5px; background: #0002; }
  .seg i { display: block; height: 100%; background: #000; transform-origin: left; }
</style>