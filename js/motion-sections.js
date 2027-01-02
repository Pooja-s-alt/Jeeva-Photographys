import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { useReducedMotion } from 'framer-motion';

const h = React.createElement;

const TOTAL_HERO_FRAMES = 240;
const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 720;

function getHeroFramePath(index) {
  const num = String(Math.max(1, Math.min(TOTAL_HERO_FRAMES, index + 1))).padStart(3, '0');
  return `images/hero-frames/frame-${num}.webp?v=6.0_3d_zip1`;
}

const HERO_STRIP_PHOTOS = [
  {
    src: 'images/portfolio-candid-bride-shy-smile.jpg',
    title: 'Shy Bridal Smiles & Floral Garland Glory',
    categoryLabel: 'Bridal Candid',
  },
  {
    src: 'images/portfolio-prewedding-beach-walk.jpg',
    title: 'Shoreline Sunset Stroll & Hand in Hand',
    categoryLabel: 'Coastal Romance',
  },
  {
    src: 'images/portfolio-wedding-thaali-akshata.jpg',
    title: 'Akshata Shower & Sacred Mangalyam',
    categoryLabel: 'Wedding Ceremony',
  },
  {
    src: 'images/portfolio-prewedding-temple-pillar-floor.jpg',
    title: 'Warm Golden Backlight & Temple Hall Romance',
    categoryLabel: 'Pre-Wedding',
  },
  {
    src: 'images/portfolio-prewedding-night-walk-lights.jpg',
    title: 'Magical Night Walk & Golden Canopy Lights',
    categoryLabel: 'Night Romance',
  },
  {
    src: 'images/portfolio-engagement-natraj-couple-sit.jpg',
    title: 'Garden Estate Lawn Couple Portrait',
    categoryLabel: 'Engagement',
  },
  {
    src: 'images/portfolio-wedding-stage-candid.jpg',
    title: 'Playful Romance & Tender Stage Candid',
    categoryLabel: 'Wedding Candid',
  },
];

function useIsCoarsePointer() {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse), (max-width: 768px)');
    const update = () => setCoarse(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return coarse;
}

/* ============================================================================
   HERO-ONLY SCROLL-SCRUBBED PHOTOGRAPHER STAGE
   - Phase 1 (0..82% Hero pin): 240-frame camera animation + "jeeva photography"
   - Phase 2 (82..100% Hero pin): Hold final smiling pose (frame 240)
   - After Hero unpins: scrolls naturally into the original About section
   ============================================================================ */
function HeroPhotographerStage() {
  const stageRef = useRef(null);
  const subLabelRef = useRef(null);
  const progressBarRef = useRef(null);
  const canvasRef = useRef(null);
  const frameCacheRef = useRef(new Array(TOTAL_HERO_FRAMES).fill(null));
  const frameLoadedRef = useRef(new Array(TOTAL_HERO_FRAMES).fill(false));
  const currentFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);

  const [activeStripIdx, setActiveStripIdx] = useState(0);
  const [studioName, setStudioName] = useState('Jeeva');
  const [studioSub, setStudioSub] = useState('Photography');
  const prefersReduced = useReducedMotion();
  const isMobileOrCoarse = useIsCoarsePointer();

  useEffect(() => {
    const syncBrand = () => {
      if (typeof window.JeevaDB !== 'undefined' && typeof window.JeevaDB.getHome === 'function') {
        const home = window.JeevaDB.getHome();
        if (home) {
          if (home.studioNameScript) setStudioName(home.studioNameScript);
          if (home.studioNameSerif) setStudioSub(home.studioNameSerif);
        }
      }
    };
    syncBrand();
    window.addEventListener('jeeva:homeUpdated', syncBrand);
    window.addEventListener('storage', syncBrand);
    return () => {
      window.removeEventListener('jeeva:homeUpdated', syncBrand);
      window.removeEventListener('storage', syncBrand);
    };
  }, []);

  // Build single-line Hero backdrop text ("JEEVA PHOTOGRAPHY")
  const backdropBrandText = `${studioName} ${studioSub}`.trim().toUpperCase();

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = document.getElementById('hero');
    if (!canvas || !heroEl) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    let drawRafId = null;
    let heroST = null;

    const drawFrame = (requestedIdx, force = false) => {
      if (cancelled) return;
      const clamped = Math.max(0, Math.min(TOTAL_HERO_FRAMES - 1, requestedIdx));

      let drawIdx = clamped;
      if (!frameLoadedRef.current[drawIdx]) {
        let found = -1;
        for (let offset = 1; offset < TOTAL_HERO_FRAMES; offset++) {
          if (clamped - offset >= 0 && frameLoadedRef.current[clamped - offset]) {
            found = clamped - offset;
            break;
          }
          if (clamped + offset < TOTAL_HERO_FRAMES && frameLoadedRef.current[clamped + offset]) {
            found = clamped + offset;
            break;
          }
        }
        if (found === -1) return;
        drawIdx = found;
      }

      if (!force && lastDrawnRef.current === drawIdx) return;

      const img = frameCacheRef.current[drawIdx];
      if (!img) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnRef.current = drawIdx;
      canvas.dataset.currentFrame = String(drawIdx + 1);
      canvas.dataset.totalFrames = String(TOTAL_HERO_FRAMES);
    };

    const scheduleDraw = () => {
      if (drawRafId === null) {
        drawRafId = requestAnimationFrame(() => {
          drawRafId = null;
          drawFrame(currentFrameRef.current);
        });
      }
    };

    const loadSingleFrame = (idx) =>
      new Promise((resolve) => {
        if (cancelled || frameLoadedRef.current[idx] || frameCacheRef.current[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          frameCacheRef.current[idx] = img;
          frameLoadedRef.current[idx] = true;
          const loadedCount = frameLoadedRef.current.filter(Boolean).length;
          canvas.dataset.loadedCount = String(loadedCount);

          if (idx === 0 || Math.abs(idx - currentFrameRef.current) <= 2) {
            drawFrame(currentFrameRef.current, idx === currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getHeroFramePath(idx);
      });

    const preloadSequence = async () => {
      await loadSingleFrame(0);
      if (cancelled) return;

      const anchors = [39, 79, 119, 159, 199, 239];
      await Promise.all(anchors.map((a) => loadSingleFrame(a)));
      if (cancelled) return;

      const batchSize = 8;
      for (let start = 1; start < TOTAL_HERO_FRAMES; start += batchSize) {
        if (cancelled) break;
        const batch = [];
        for (let j = start; j < Math.min(TOTAL_HERO_FRAMES, start + batchSize); j++) {
          if (!frameLoadedRef.current[j]) {
            batch.push(loadSingleFrame(j));
          }
        }
        if (batch.length) {
          await Promise.all(batch);
        }
      }

      if (!cancelled && typeof window.ScrollTrigger !== 'undefined') {
        window.ScrollTrigger.refresh();
      }
    };

    preloadSequence();

    if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return () => {
        cancelled = true;
      };
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const scrollDistance = isMobileOrCoarse ? '+=1550' : '+=2300';

    const gsapCtx = gsap.context(() => {
      heroST = ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: scrollDistance,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          const animP = Math.min(1, p / 0.82);
          currentFrameRef.current = Math.round(animP * (TOTAL_HERO_FRAMES - 1));

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
          }
          if (subLabelRef.current) {
            const textP = Math.min(1, p / 0.35);
            subLabelRef.current.style.opacity = String((0.72 + textP * 0.28).toFixed(3));
          }

          const nextStrip = Math.min(
            HERO_STRIP_PHOTOS.length - 1,
            Math.floor(Math.min(0.999, p / 0.85) * HERO_STRIP_PHOTOS.length)
          );
          setActiveStripIdx((prev) => (prev !== nextStrip ? nextStrip : prev));

          const lensFlash = document.getElementById('jpHeroLensFlash');
          if (lensFlash) {
            if (animP > 0.28 && animP < 0.46) {
              const wave = Math.sin(((animP - 0.28) / 0.18) * Math.PI);
              lensFlash.style.opacity = String((wave * 0.9).toFixed(3));
              lensFlash.style.transform = `translate(-50%, -50%) scale(${(0.55 + wave * 0.8).toFixed(3)})`;
            } else {
              lensFlash.style.opacity = '0';
            }
          }

          scheduleDraw();
        },
      });
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize, { passive: true });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      cancelled = true;
      clearTimeout(refreshTimer);
      window.removeEventListener('resize', onResize);
      if (drawRafId !== null) cancelAnimationFrame(drawRafId);
      if (heroST) heroST.kill();
      gsapCtx.revert();
    };
  }, [prefersReduced, isMobileOrCoarse]);

  const openPhotoLightbox = (idx) => {
    setActiveStripIdx(idx);
    if (window.LightboxInstance && typeof window.LightboxInstance.open === 'function') {
      const items = HERO_STRIP_PHOTOS.map((p) => ({
        title: p.title,
        categoryLabel: p.categoryLabel,
        fullImage: p.src,
        image: p.src,
      }));
      window.LightboxInstance.open(items, idx);
    }
  };

  return h(
    'div',
    { ref: stageRef, className: 'jp-hero-stage' },

    // Subtle champagne gold studio aura behind photographer
    h('div', { className: 'jp-hero-studio-aura', 'aria-hidden': 'true' }),

    // Layer 1: Single-Line Large Gold "jeeva photography" Typography Behind Photographer
    h(
      'div',
      {
        className: 'jp-hero-backdrop-type',
        'aria-hidden': 'true',
      },
      h(
        'div',
        { className: 'jp-hero-wordmark-wrap' },
        h(
          'span',
          {
            ref: subLabelRef,
            className: 'jp-hero-wordmark-main',
          },
          backdropBrandText
        )
      )
    ),

    // Layer 2: Hero Character Canvas (lives strictly inside the Hero stage)
    h(
      'div',
      { className: 'jp-hero-cutout-wrap' },
      h(
        'div',
        {
          id: 'heroCanvasSlot',
          className: 'jp-hero-canvas-slot',
        },
        h('canvas', {
          ref: canvasRef,
          id: 'heroSequenceCanvas',
          width: FRAME_WIDTH,
          height: FRAME_HEIGHT,
          className: 'jp-shared-character-canvas',
          'aria-label': 'Jeeva — Scroll-Controlled Photographer Animation',
        }),
        h('div', { id: 'jpHeroLensFlash', className: 'jp-hero-lens-flash', 'aria-hidden': 'true' })
      )
    ),

    // Layer 3: Horizontal Photography Thumbnail Strip Below Character
    h(
      'div',
      { className: 'jp-hero-strip-wrap' },
      h(
        'div',
        { className: 'jp-hero-strip-track', role: 'list', 'aria-label': 'Featured Wedding Photography Strip' },
        HERO_STRIP_PHOTOS.map((photo, idx) => {
          const isActive = idx === activeStripIdx;
          return h(
            'button',
            {
              key: photo.src,
              type: 'button',
              role: 'listitem',
              className: `jp-strip-card ${isActive ? 'is-active' : ''}`,
              onClick: () => openPhotoLightbox(idx),
              onMouseEnter: () => setActiveStripIdx(idx),
              'aria-label': `Preview ${photo.title}`,
            },
            h('img', {
              src: photo.src,
              alt: photo.title,
              className: 'jp-strip-img',
              loading: 'eager',
              draggable: false,
            }),
            h('span', { className: 'jp-strip-caption' }, photo.categoryLabel)
          );
        })
      )
    ),

    // Scroll Scrub Progress Bar
    h(
      'div',
      { className: 'jp-hero-scroll-progress-track', 'aria-hidden': 'true' },
      h('div', { ref: progressBarRef, className: 'jp-hero-scroll-progress-fill' })
    )
  );
}

function mountMotionSections() {
  const heroMount = document.getElementById('heroPhotographerStage');
  if (!heroMount) return;
  createRoot(heroMount).render(h(HeroPhotographerStage));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountMotionSections);
} else {
  mountMotionSections();
}
