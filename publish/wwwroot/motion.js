/* Gentle motion: hero entrance, cards rising into view, smooth wheel scrolling. Safe to remove. */
(() => {
  const d = document, root = d.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('m-on');
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('m-in')));
  const header = d.querySelector('header');
  const onScroll = () => header && header.classList.toggle('m-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const items = [...d.querySelectorAll('#grid article, .bar')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, i = el.closest('#grid') ? [...el.parentNode.children].filter(c => !c.hidden).indexOf(el) % 3 : 0;
      el.style.transitionDelay = (i * 90) + 'ms';
      el.classList.add('m-show'); io.unobserve(el);
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => { el.classList.add('m-rise'); io.observe(el); });
  }
  if (window.Lenis && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    d.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = d.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -10 }); }
    }));
    const dlg = d.querySelector('dialog');
    if (dlg) new MutationObserver(() => dlg.open ? lenis.stop() : lenis.start()).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  }
})();
