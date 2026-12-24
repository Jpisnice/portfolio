import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';

export function initMotion(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, Draggable, InertiaPlugin, CustomEase);
  const mm = gsap.matchMedia(root);
  let dead = false;

  mm.add('(prefers-reduced-motion: no-preference)', (ctx) => {
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const off: (() => void)[] = [];

    document.fonts.ready.then(() => {
      if (dead) return;
      ctx.add(() => {
        const q = gsap.utils.toArray<HTMLElement>;

        // Intro: counter, curtain lifts, name rises and widens
        const name = SplitText.create('.hero h1 span', { type: 'chars', mask: 'chars' });
        const hop = CustomEase.create('hop', '0.85, 0, 0.1, 1');
        const count = { v: 0 };
        const loader = root.querySelector<HTMLElement>('.loader')!;
        gsap.set('.hero h1', { visibility: 'visible' });
        lenis.stop();
        gsap.timeline({ onComplete: () => lenis.start() })
          .to(count, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { loader.textContent = String(Math.round(count.v)); } })
          .to(loader, { yPercent: -100, duration: 0.9, ease: hop })
          .set(loader, { display: 'none' })
          .from(name.chars, { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.035 }, '-=0.45')
          .fromTo('.hero h1', { '--w': 50 }, { '--w': 100, duration: 1.4, ease: 'expo.out' }, '<')
          .from('.hero .row, .nav', { autoAlpha: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=1')
          .add(() => ctx.add(() => {
            gsap.fromTo('.hero h1', { '--w': 100 }, { '--w': 55, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
          }));

        // Progress bar, and a nav that steps aside while you read
        gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
        const hide = gsap.to('.nav', { yPercent: -160, duration: 0.35, paused: true, ease: 'power2.inOut' });
        ScrollTrigger.create({ start: 200, end: 'max', onUpdate: (self) => { self.direction === 1 ? hide.play() : hide.reverse(); } });

        // Buttons lean towards the pointer
        if (matchMedia('(pointer: fine)').matches) {
          q('[data-magnetic]').forEach((el) => {
            const x = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
            const y = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              x((e.clientX - r.left - r.width / 2) * 0.25);
              y((e.clientY - r.top - r.height / 2) * 0.35);
            };
            const reset = () => { x(0); y(0); };
            el.addEventListener('pointermove', move);
            el.addEventListener('pointerleave', reset);
            off.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); });
          });
        }

        q('[data-lines]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
            onSplit: (s) => {
              gsap.set(el, { visibility: 'visible' });
              return gsap.from(s.lines, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%' } });
            }
          });
        });

        // Marquee leans and speeds up with scroll velocity
        const loop = gsap.to('.track', { xPercent: -50, duration: 25, ease: 'none', repeat: -1 });
        const skew = gsap.quickTo('.track', 'skewX', { duration: 0.4 });
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-3000, 3000, self.getVelocity());
            skew(v / -200);
            gsap.fromTo(loop, { timeScale: 1 + Math.abs(v) / 500 }, { timeScale: 1, duration: 1, overwrite: true });
          }
        });
        const settle = () => skew(0);
        ScrollTrigger.addEventListener('scrollEnd', settle);
        off.push(() => ScrollTrigger.removeEventListener('scrollEnd', settle));

        const read = SplitText.create('[data-scrub]', { type: 'words' });
        gsap.from(read.words, { opacity: 0.12, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '[data-scrub]', start: 'top 80%', end: 'bottom 50%', scrub: true } });

        q('[data-count]').forEach((el) => {
          const n = { v: 0 };
          gsap.to(n, {
            v: Number(el.dataset.count), duration: 1.6, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
            onUpdate: () => { el.textContent = `${Math.round(n.v).toLocaleString('en-US')}+`; }
          });
        });

        gsap.from('.timeline line', { drawSVG: 0, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } });

        gsap.from('.chip', { y: -200, rotation: () => gsap.utils.random(-30, 30), opacity: 0, ease: 'back.out(1.4)', stagger: 0.05, scrollTrigger: { trigger: '.tray', start: 'top 75%' } });
        // Throwable chips, mouse only so touch scrolling still works
        if (matchMedia('(pointer: fine)').matches) Draggable.create('.chip', { bounds: '.tray', inertia: true });

        const label = root.querySelector<HTMLElement>('[data-scramble]')!;
        const btn = label.parentElement!;
        const scramble = () => gsap.to(label, { duration: 0.7, scrambleText: { text: 'Email me', chars: 'lowerCase' }, overwrite: true });
        btn.addEventListener('pointerenter', scramble);
        off.push(() => btn.removeEventListener('pointerenter', scramble));

        ScrollTrigger.sort(); // page order, so the pinned section is measured correctly
        ScrollTrigger.refresh();
      });
    });

    return () => {
      off.forEach((f) => f());
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  });

  return () => { dead = true; mm.revert(); };
}