import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'framer-motion';

const h = React.createElement;

const TOTAL_HERO_FRAMES = 240;
const FRAME_WIDTH = 1080;
const FRAME_HEIGHT = 1920;

function getHeroFramePath(index) {
  const num = String(Math.max(1, Math.min(TOTAL_HERO_FRAMES, index + 1))).padStart(3, '0');
  return `images/hero-frames/frame-${num}.webp?v=5.2_3d_240`;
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

const FOUNDER_CARDS = [
  {
    id: 'wedding-photography',
    slot: 'top-left',
    badge: '01 · Heritage & Vows',
    title: 'Wedding Photography',
    desc: 'Capturing sacred ceremonies, candid emotions & royal celebrations with editorial finesse.',
    href: '#portfolio',
    floatY: [-7, 7, -7],
    floatRotate: [-0.8, 0.8, -0.8],
    floatDuration: 4.8,
    delay: 0.08,
    enterFrom: { x: -48, y: -24, rotateY: 16 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('path', { d: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z' }),
      h('circle', { cx: 12, cy: 13, r: 4 })
    ),
  },
  {
    id: 'cinematic-storytelling',
    slot: 'top-right',
    badge: '02 · 4K Cinema',
    title: 'Cinematic Storytelling',
    desc: 'Turning fleeting glances and heartfelt vows into timeless, theater-grade wedding films.',
    href: '#highlights',
    floatY: [6, -8, 6],
    floatRotate: [0.9, -0.7, 0.9],
    floatDuration: 5.4,
    delay: 0.18,
    enterFrom: { x: 48, y: -24, rotateY: -16 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('polygon', { points: '23 7 16 12 23 17 23 7' }),
      h('rect', { x: 1, y: 5, width: 15, height: 14, rx: 2, ry: 2 })
    ),
  },
  {
    id: 'professional-editing',
    slot: 'bottom-left',
    badge: '03 · Color Craft',
    title: 'Professional Editing',
    desc: 'Calibrated color grading, true-to-life skin tones & artisanal retouching in every frame.',
    href: '#behind-the-lens',
    floatY: [7, -6, 7],
    floatRotate: [-0.6, 0.9, -0.6],
    floatDuration: 5.1,
    delay: 0.28,
    enterFrom: { x: -48, y: 24, rotateY: 14 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('circle', { cx: 12, cy: 12, r: 3 }),
      h('path', { d: 'M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41' })
    ),
  },
  {
    id: 'pre-wedding-photography',
    slot: 'bottom-right',
    badge: '04 · Destination',
    title: 'Pre-Wedding Photography',
    desc: 'Intimate couple portraits styled around natural light, architecture & authentic chemistry.',
    href: '#packages',
    floatY: [-8, 6, -8],
    floatRotate: [0.7, -0.8, 0.7],
    floatDuration: 5.8,
    delay: 0.36,
    enterFrom: { x: 48, y: 24, rotateY: -14 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('path', { d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' })
    ),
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
   COORDINATED HERO + ABOUT SHARED CANVAS JOURNEY
   - Phase 1 (0..82% Hero pin): 240-frame camera animation + jeeva photography reveal
   - Phase 2 (82..100% Hero pin): Hold final smiling pose (frame 240)
   - Phase 3 (Hero unpin -> About center): Single shared Canvas travels Hero -> About
   - Phase 4 (About center & beyond): Character settles stationary inside #about
   ============================================================================ */
function HeroPhotographerStage() {
  const stageRef = useRef(null);
  const subLabelRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeStripIdx, setActiveStripIdx] = useState(0);
  const [studioName, setStudioName] = useState('Jeeva');
  const [studioSub, setStudioSub] = useState('Photography');
  const prefersReduced = useReducedMotion();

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

  // Build single-line Hero backdrop text ("jeeva photography")
  const backdropBrandText = `${studioName} ${studioSub}`.trim().toLowerCase();

  useEffect(() => {
    const onHeroProgress = (e) => {
      const p = e.detail ? e.detail.heroProgress : 0;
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
    };

    window.addEventListener('jeeva:heroProgress', onHeroProgress);
    return () => window.removeEventListener('jeeva:heroProgress', onHeroProgress);
  }, []);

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

    // Layer 2: Hero Character Target Slot (occupied by the single shared Canvas)
    h(
      'div',
      { className: 'jp-hero-cutout-wrap' },
      h(
        'div',
        {
          id: 'heroCanvasSlot',
          className: 'jp-hero-canvas-slot',
        },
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

/* ============================================================================
   ANIMATION 2: ABOUT SECTION — FLOATING FOUNDER 3D STAGE (SHARED CANVAS TARGET)
   ============================================================================ */
function AboutFloatingFounder() {
  const stageRef = useRef(null);
  const [founderName, setFounderName] = useState('Jeeva');
  const [founderRole, setFounderRole] = useState('Founder & Lead Artist');
  const [cardsVisible, setCardsVisible] = useState(false);
  const prefersReduced = useReducedMotion();
  const isMobileOrCoarse = useIsCoarsePointer();

  useEffect(() => {
    const syncAbout = () => {
      if (typeof window.JeevaDB !== 'undefined' && typeof window.JeevaDB.getAbout === 'function') {
        const ab = window.JeevaDB.getAbout();
        if (ab) {
          if (ab.founderName) setFounderName(ab.founderName);
          if (ab.founderRole) setFounderRole(ab.founderRole);
        }
      }
    };
    syncAbout();
    window.addEventListener('jeeva:aboutUpdated', syncAbout);
    window.addEventListener('storage', syncAbout);
    return () => {
      window.removeEventListener('jeeva:aboutUpdated', syncAbout);
      window.removeEventListener('storage', syncAbout);
    };
  }, []);

  // Show the 4 floating cards as the character nears & arrives in #about
  useEffect(() => {
    if (prefersReduced) {
      setCardsVisible(true);
      return;
    }
    const onTransition = (e) => {
      if (e.detail && e.detail.transitionProgress >= 0.65) {
        setCardsVisible(true);
      }
    };
    window.addEventListener('jeeva:transitionProgress', onTransition);
    return () => window.removeEventListener('jeeva:transitionProgress', onTransition);
  }, [prefersReduced]);

  const handleCardClick = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return h(
    'div',
    { ref: stageRef, className: 'jp-founder-3d-stage' },
    h('div', { className: 'jp-founder-arch-glow', 'aria-hidden': 'true' }),
    h('div', { className: 'jp-founder-3d-ring', 'aria-hidden': 'true' }),

    h(
      'div',
      { className: 'jp-founder-scene' },
      // Destination Slot in Center of About Section (shared Canvas docks directly here!)
      h(
        'div',
        { className: 'jp-founder-center-wrap' },
        h('div', {
          id: 'aboutCharacterSlot',
          className: 'jp-about-canvas-slot',
          'aria-label': 'Jeeva — Founder & Lead Wedding Photographer',
        }),
        h('div', { className: 'jp-founder-ground-shadow', 'aria-hidden': 'true' }),
        h(
          'div',
          { className: 'jp-founder-nameplate' },
          h('span', { className: 'jp-founder-badge-name' }, founderName),
          h('span', { className: 'jp-founder-badge-role' }, founderRole)
        )
      ),

      // 4 Surrounding Floating 3D Information Cards
      h(
        motion.div,
        {
          className: 'jp-floating-cards-layer',
          initial: 'hidden',
          animate: cardsVisible ? 'visible' : 'hidden',
          whileInView: 'visible',
          viewport: { once: true, amount: 0.1 },
        },
        FOUNDER_CARDS.map((card) =>
          h(
            motion.div,
            {
              key: card.id,
              className: `jp-founder-float-card jp-slot-${card.slot}`,
              variants: {
                hidden: prefersReduced
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      x: isMobileOrCoarse ? 0 : card.enterFrom.x,
                      y: isMobileOrCoarse ? 24 : card.enterFrom.y,
                      scale: 0.9,
                      rotateY: isMobileOrCoarse ? 0 : card.enterFrom.rotateY,
                    },
                visible: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotateY: 0,
                  transition: {
                    duration: 0.85,
                    delay: card.delay,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              },
              onClick: () => handleCardClick(card.href),
              role: 'button',
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(card.href);
                }
              },
            },
            h(
              motion.div,
              {
                className: 'jp-float-card-inner',
                animate:
                  prefersReduced || isMobileOrCoarse
                    ? {}
                    : {
                        y: card.floatY,
                        rotateZ: card.floatRotate,
                      },
                whileHover: prefersReduced
                  ? {}
                  : {
                      scale: 1.045,
                      y: -6,
                      rotateX: 3,
                      rotateY: card.slot.includes('left') ? 4 : -4,
                    },
                transition: {
                  y: {
                    duration: card.floatDuration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotateZ: {
                    duration: card.floatDuration * 1.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  scale: { type: 'spring', stiffness: 280, damping: 20 },
                },
              },
              h(
                'div',
                { className: 'jp-float-card-top' },
                h('span', { className: 'jp-float-card-icon' }, card.icon),
                h('span', { className: 'jp-float-card-badge' }, card.badge)
              ),
              h('h4', { className: 'jp-float-card-title' }, card.title),
              h('p', { className: 'jp-float-card-desc' }, card.desc)
            )
          )
        )
      )
    ),

    // Filmstrip Timecode Ruler Baseline
    h(
      'div',
      { className: 'jp-filmstrip-ruler', 'aria-hidden': 'true' },
      ['01', '02', '03', '04', '05', '06', '07', '08', '09'].map((num) =>
        h(
          'div',
          { key: num, className: 'jp-ruler-tick-group' },
          h('span', { className: 'jp-ruler-num' }, num),
          h('span', { className: 'jp-ruler-ticks' })
        )
      )
    )
  );
}

/* ============================================================================
   SINGLE SHARED CANVAS DIRECTOR (COORDINATED GSAP SCROLLTRIGGER PIPELINE)
   ============================================================================ */
function SharedCharacterCanvasDirector() {
  const canvasRef = useRef(null);
  const frameCacheRef = useRef(new Array(TOTAL_HERO_FRAMES).fill(null));
  const frameLoadedRef = useRef(new Array(TOTAL_HERO_FRAMES).fill(false));
  const currentFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const transitionProgressRef = useRef(0);
  const prefersReduced = useReducedMotion();
  const isMobileOrCoarse = useIsCoarsePointer();

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = document.getElementById('hero');
    const heroSlot = document.getElementById('heroCanvasSlot');
    const aboutStage = document.querySelector('.jp-founder-3d-stage');
    const aboutSlot = document.getElementById('aboutCharacterSlot');

    if (!canvas || !heroEl || !heroSlot || !aboutStage || !aboutSlot) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    let drawRafId = null;
    let posRafId = null;
    let heroST = null;
    let transitionST = null;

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

    const updateSharedPosition = () => {
      posRafId = null;
      const tp = transitionProgressRef.current;
      const hRect = heroSlot.getBoundingClientRect();
      const aRect = aboutSlot.getBoundingClientRect();

      let x, y, w, hPx;
      if (tp <= 0.001) {
        x = hRect.left;
        y = hRect.top;
        w = hRect.width;
        hPx = hRect.height;
        canvas.classList.remove('is-in-about');
      } else if (tp >= 0.999) {
        x = aRect.left;
        y = aRect.top;
        w = aRect.width;
        hPx = aRect.height;
        canvas.classList.add('is-in-about');
      } else {
        const eased = tp < 0.5 ? 2 * tp * tp : 1 - Math.pow(-2 * tp + 2, 2) / 2;
        x = hRect.left + (aRect.left - hRect.left) * eased;
        y = hRect.top + (aRect.top - hRect.top) * eased;
        w = hRect.width + (aRect.width - hRect.width) * eased;
        hPx = hRect.height + (aRect.height - hRect.height) * eased;
        if (tp > 0.7) canvas.classList.add('is-in-about');
        else canvas.classList.remove('is-in-about');
      }

      canvas.style.width = `${w.toFixed(2)}px`;
      canvas.style.height = `${hPx.toFixed(2)}px`;
      canvas.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      canvas.dataset.transitionProgress = tp.toFixed(3);
    };

    const schedulePositionUpdate = () => {
      if (posRafId === null) {
        posRafId = requestAnimationFrame(updateSharedPosition);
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
    updateSharedPosition();

    if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      window.addEventListener('scroll', schedulePositionUpdate, { passive: true });
      window.addEventListener('resize', schedulePositionUpdate, { passive: true });
      return () => {
        cancelled = true;
        window.removeEventListener('scroll', schedulePositionUpdate);
        window.removeEventListener('resize', schedulePositionUpdate);
      };
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const scrollDistance = isMobileOrCoarse ? '+=1550' : '+=2300';

    const gsapCtx = gsap.context(() => {
      // PHASE 1 (0..0.82): Camera animation 1..240 | PHASE 2 (0.82..1.0): Hold final smile (frame 240)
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

          window.dispatchEvent(new CustomEvent('jeeva:heroProgress', { detail: { heroProgress: p } }));
          scheduleDraw();
          schedulePositionUpdate();
        },
      });

      // PHASE 3 (Hero unpins -> About slot arrives in view): Smooth physical travel Hero -> About
      // PHASE 4 (About slot positioned & further down): Stays docked stationary in About center
      transitionST = ScrollTrigger.create({
        trigger: aboutSlot,
        start: () => (heroST ? heroST.end : 1800),
        end: () => (isMobileOrCoarse ? 'center 34%' : 'center center'),
        scrub: true,
        onUpdate: (self) => {
          transitionProgressRef.current = Math.max(0, Math.min(1, self.progress));
          if (self.progress > 0.01 && currentFrameRef.current < TOTAL_HERO_FRAMES - 1) {
            currentFrameRef.current = TOTAL_HERO_FRAMES - 1;
            scheduleDraw();
          }
          window.dispatchEvent(
            new CustomEvent('jeeva:transitionProgress', { detail: { transitionProgress: self.progress } })
          );
          schedulePositionUpdate();
        },
      });
    });

    // Keep docked position synced with native scroll & resize even after Phase 4 completes
    const onNativeScrollOrResize = () => {
      schedulePositionUpdate();
    };
    window.addEventListener('scroll', onNativeScrollOrResize, { passive: true });
    window.addEventListener('resize', () => {
      ScrollTrigger.refresh();
      schedulePositionUpdate();
    }, { passive: true });

    // Initial refresh after layout settles
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
      updateSharedPosition();
    }, 200);

    return () => {
      cancelled = true;
      clearTimeout(refreshTimer);
      window.removeEventListener('scroll', onNativeScrollOrResize);
      if (drawRafId !== null) cancelAnimationFrame(drawRafId);
      if (posRafId !== null) cancelAnimationFrame(posRafId);
      if (heroST) heroST.kill();
      if (transitionST) transitionST.kill();
      gsapCtx.revert();
    };
  }, [prefersReduced, isMobileOrCoarse]);

  return h('canvas', {
    ref: canvasRef,
    id: 'heroSequenceCanvas',
    width: FRAME_WIDTH,
    height: FRAME_HEIGHT,
    className: 'jp-shared-character-canvas',
    'aria-label': 'Jeeva — Scroll-Controlled Photographer Journey',
  });
}

/* ============================================================================
   UNIFIED PORTAL EXPERIENCE (SYNCHRONOUSLY COMMITS HERO, ABOUT & SHARED CANVAS)
   ============================================================================ */
function JeevaMotionExperience({ heroMount, aboutMount }) {
  return h(
    React.Fragment,
    null,
    heroMount ? createPortal(h(HeroPhotographerStage), heroMount) : null,
    aboutMount ? createPortal(h(AboutFloatingFounder), aboutMount) : null,
    h(SharedCharacterCanvasDirector)
  );
}

function mountMotionSections() {
  const heroMount = document.getElementById('heroPhotographerStage');
  const aboutMount = document.getElementById('aboutFloatingFounderMount');
  if (!heroMount && !aboutMount) return;

  let sharedMount = document.getElementById('sharedCharacterCanvasMount');
  if (!sharedMount) {
    sharedMount = document.createElement('div');
    sharedMount.id = 'sharedCharacterCanvasMount';
    document.body.appendChild(sharedMount);
  }
  createRoot(sharedMount).render(
    h(JeevaMotionExperience, { heroMount, aboutMount })
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountMotionSections);
} else {
  mountMotionSections();
}
