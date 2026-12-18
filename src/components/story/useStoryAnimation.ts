'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { editions, watchImage } from '@/lib/editions';
import { clamp, getEditionProgress, getStoryFrame, type StoryFrame } from '@/lib/story-animation';

type Snapshot = { edition: number; step: number; showEditions: boolean; showCaption: boolean };
const initial: Snapshot = { edition: 0, step: 4, showEditions: true, showCaption: false };

export function useStoryAnimation(root: RefObject<HTMLElement | null>) {
  const [snapshot, setSnapshot] = useState<Snapshot>(initial);
  const [visible, setVisible] = useState(false);
  const mode = useRef<'static' | 'animated' | 'reduced'>('static');
  const selectEdition = useRef<(index: number) => void>(() => {});
  const signature = useRef(JSON.stringify(initial));

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const stage = el.querySelector<HTMLElement>('.stage');
    const top = el.querySelector<SVGGElement>('[data-part="top"]');
    const bottom = el.querySelector<SVGGElement>('[data-part="bottom"]');
    const box = el.querySelector<SVGGElement>('[data-part="case"]');
    const progress = el.querySelector<HTMLElement>('[role="progressbar"]');
    if (!stage || !top || !bottom || !box || !progress) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let smooth = 0;
    let target = 0;
    let raf = 0;
    let lastPercent = -1;
    let lastEdition = 0;
    let preloaded = false;
    const vars = ['--story-progress', '--strap-opacity', '--case-opacity', '--screen-opacity', '--watch-transform', '--watch-flip', '--edition-opacity', '--caption-opacity'];

    function publish(next: Snapshot) {
      const key = JSON.stringify(next);
      if (signature.current !== key) {
        signature.current = key;
        setSnapshot(next);
      }
    }

    function apply(frame: StoryFrame) {
      if (!el || !top || !bottom || !box || !progress) return;
      const { raw, strapOpacity, caseOpacity, screenOpacity, topOffset, bottomOffset, caseScale, rotation, flip, lift, zoom, edition, step, editionOpacity, captionOpacity } = frame;
      el.style.setProperty('--story-progress', `${raw * 100}%`);
      el.style.setProperty('--strap-opacity', String(strapOpacity));
      el.style.setProperty('--case-opacity', String(caseOpacity));
      el.style.setProperty('--screen-opacity', String(screenOpacity));
      el.style.setProperty('--watch-transform', `perspective(1400px) translateY(${lift}px) scale(${1 + zoom * .4}) rotateY(${rotation}deg)`);
      el.style.setProperty('--watch-flip', flip ? 'scaleX(-1)' : 'none');
      el.style.setProperty('--edition-opacity', String(editionOpacity));
      el.style.setProperty('--caption-opacity', String(captionOpacity));
      top.setAttribute('transform', `translate(0 ${topOffset})`);
      bottom.setAttribute('transform', `translate(0 ${bottomOffset})`);
      box.setAttribute('transform', `translate(250 310.245) scale(${caseScale}) translate(-250 -310.245)`);
      const percent = Math.round(raw * 100);
      if (percent !== lastPercent) {
        progress.setAttribute('aria-valuenow', String(percent));
        lastPercent = percent;
      }
      lastEdition = edition;
      publish({ edition, step, showEditions: editionOpacity > 0, showCaption: captionOpacity > 0 });
    }

    function clearTransforms() {
      if (!el || !top || !bottom || !box) return;
      vars.forEach(name => el.style.removeProperty(name));
      [top, bottom, box].forEach(part => part.removeAttribute('transform'));
    }

    function readTarget() {
      if (!el || !stage) return 0;
      const distance = Math.max(1, el.offsetHeight - stage.offsetHeight);
      return clamp(-el.getBoundingClientRect().top / distance);
    }

    function tick() {
      raf = 0;
      if (mode.current !== 'animated' || document.hidden) return;
      const delta = target - smooth;
      smooth = Math.abs(delta) < .0003 ? target : smooth + delta * .1;
      apply(getStoryFrame(smooth));
      if (smooth !== target) raf = requestAnimationFrame(tick);
    }

    function requestUpdate() {
      if (mode.current !== 'animated') return;
      target = readTarget();
      if (!raf && !document.hidden && target !== smooth) raf = requestAnimationFrame(tick);
    }

    function configure() {
      if (!el) return;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (motion.matches) {
        mode.current = 'reduced';
        el.dataset.animated = 'false';
        clearTransforms();
        publish({ edition: lastEdition, step: 4, showEditions: true, showCaption: false });
      } else {
        mode.current = 'animated';
        el.dataset.animated = 'true';
        smooth = target = readTarget();
        apply(getStoryFrame(smooth));
      }
    }

    function onVisibilityChange() {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else requestUpdate();
    }

    function preload() {
      if (preloaded) return;
      preloaded = true;
      editions.forEach(edition => {
        const img = new window.Image();
        img.decoding = 'async';
        img.src = watchImage(edition);
        void img.decode().catch(() => {});
      });
    }

    // SSR exibe uma versão completa; a área longa só é ativada com JavaScript.
    const setupRaf = requestAnimationFrame(configure);
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    motion.addEventListener('change', configure);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) setVisible(entry.isIntersecting);
    });
    observer.observe(stage);
    const preloader = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { preload(); preloader.disconnect(); }
    }, { rootMargin: '500px' });
    preloader.observe(el);

    selectEdition.current = index => {
      if (mode.current === 'reduced') {
        lastEdition = index;
        publish({ edition: index, step: 4, showEditions: true, showCaption: false });
      } else if (mode.current === 'animated') {
        const start = el.getBoundingClientRect().top + window.scrollY;
        const distance = el.offsetHeight - stage.offsetHeight;
        window.scrollTo({ top: start + distance * getEditionProgress(index), behavior: 'smooth' });
      }
    };

    return () => {
      cancelAnimationFrame(setupRaf);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      motion.removeEventListener('change', configure);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer.disconnect();
      preloader.disconnect();
      clearTransforms();
      delete el.dataset.animated;
      mode.current = 'static';
      selectEdition.current = () => {};
    };
  }, [root]);

  const chooseEdition = useCallback((index: number) => {
    if (mode.current === 'static') return false;
    selectEdition.current(index);
    return true;
  }, []);

  return { snapshot, visible, chooseEdition };
}
