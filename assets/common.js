/* Smooth scroll and reduced-motion switch. */
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.toggle('still', STILL);
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
if (!STILL) {
  window.lenis = new Lenis({ lerp: .11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
/* Header tucks away while scrolling down, returns on the way up */
if (!STILL) { const top = document.querySelector('.top'); if (top) { top.style.transition = 'translate .35s'; lenis.on('scroll', l => { const y = l.scroll, free = y > (+top.dataset.free || 0) + innerHeight * .6; top.style.translate = free && l.direction > 0 ? '0 -110%' : '0'; }); top.addEventListener('focusin', () => top.style.translate = '0'); } }
const goTo = y => window.lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo(0, y);
/* Split an element into word spans */
const words = el => { const t = el.textContent.trim().split(/\s+/); el.innerHTML = t.map(w => `<span class="w">${w}</span>`).join(' '); return el.querySelectorAll('.w'); };
addEventListener('load', () => document.fonts.ready.then(() => ScrollTrigger.refresh()));
/* Menu links glide to their section, including pinned ones */
if (!STILL) document.addEventListener('click', ev => {
  const a = ev.target.closest('a[href^="#"]'); if (!a || ev.defaultPrevented) return;
  const t = document.querySelector(a.getAttribute('href')); if (!t) return;
  ev.preventDefault();
  const pin = ScrollTrigger.getAll().find(s => s.pin === t);
  goTo(pin ? (t.dataset.jump === "end" ? pin.end : pin.start) : t.getBoundingClientRect().top + scrollY);
});
