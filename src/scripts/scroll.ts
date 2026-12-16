import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTER_EVENT, type ChapterEventDetail } from '../lib/events';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
const labels = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-label]'));
const shortLabels = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-short]'));
const dots = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-dot]'));
const progressEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-progress]'));
const progressText = document.querySelector<HTMLElement>('[data-scroll-percent]');

let lenis: Lenis | null = null;

if (!reduced) {
  lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

let lastKey = '';

function update() {
  const vh = window.innerHeight;
  const scrollY = window.scrollY;
  const mid = scrollY + vh * 0.5;

  let activeIndex = 0;
  let activeProgress = 0;

  sections.forEach((section, i) => {
    const rect = section.getBoundingClientRect();
    const top = rect.top + scrollY;
    const height = rect.height || 1;
    if (mid >= top && mid < top + height) {
      activeIndex = i;
      activeProgress = Math.min(1, Math.max(0, (mid - top) / height));
    }
  });

  const active = sections[activeIndex];
  if (!active) return;

  const label = active.dataset.chapterLabel ?? '';
  const shortLabel = label.split('/')[0]?.trim() ?? '';
  const id = active.dataset.chapter ?? '';

  labels.forEach((el) => {
    if (el.textContent !== label) el.textContent = label;
  });
  shortLabels.forEach((el) => {
    if (el.textContent !== shortLabel) el.textContent = shortLabel;
  });
  dots.forEach((el, i) => el.classList.toggle('is-active', i === activeIndex));

  const max = Math.max(1, document.documentElement.scrollHeight - vh);
  const totalProgress = Math.min(1, Math.max(0, scrollY / max));

  progressEls.forEach((el) => {
    el.style.transform = `scaleY(${totalProgress})`;
  });
  if (progressText) {
    progressText.textContent = `${String(Math.round(totalProgress * 100)).padStart(3, '0')}%`;
  }

  const key = `${activeIndex}:${totalProgress.toFixed(3)}:${activeProgress.toFixed(3)}`;
  if (key !== lastKey) {
    lastKey = key;
    const detail: ChapterEventDetail = { activeIndex, id, label, progress: activeProgress, totalProgress };
    window.dispatchEvent(new CustomEvent<ChapterEventDetail>(CHAPTER_EVENT, { detail }));
  }
}

// Enlaces internos con scroll suave (Lenis si está activo).
document.addEventListener('click', (event) => {
  const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!anchor) return;
  const hash = anchor.getAttribute('href');
  if (!hash || hash === '#') return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  event.preventDefault();
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4 });
  } else {
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
  history.replaceState(null, '', hash);
});

// Revelado de bloques al entrar en pantalla.
if (!reduced) {
  gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
    gsap.from(el, {
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

window.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', update, { passive: true });
window.addEventListener('load', update);

// Primer cálculo tras el layout inicial y tras el boot.
update();
requestAnimationFrame(update);
window.addEventListener('eh:booted', update);
