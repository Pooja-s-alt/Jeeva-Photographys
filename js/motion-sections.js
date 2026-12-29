import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

const h = React.createElement;

const HERO_POSES = [
  {
    src: 'images/hero-photographer-1.png',
    alt: 'Jeeva — Fine-Art Wedding Photographer Portrait',
    caption: '01 · Visual Storyteller',
  },
  {
    src: 'images/hero-photographer-2.png',
    alt: 'Jeeva — Focusing the Camera Lens',
    caption: '02 · Precision & Light',
  },
  {
    src: 'images/hero-photographer-3.png',
    alt: 'Jeeva — Capturing Timeless Moments Through the Lens',
    caption: '03 · Framing Emotion',
  },
];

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
   ANIMATION 1: HERO PHOTOGRAPHER STAGE
   ============================================================================ */
function HeroPhotographerStage() {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const [poseIndex, setPoseIndex] = useState(0);
  const [useVideoMode, setUseVideoMode] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [activeStripIdx, setActiveStripIdx] = useState(2);
  const [studioName, setStudioName] = useState('Jeeva');
  const [studioSub, setStudioSub] = useState('Photography');
  const prefersReduced = useReducedMotion();
  const isMobileOrCoarse = useIsCoarsePointer();

  // Sync studio display text with JeevaDB if customized in Admin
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

  // Preload photographer pose cutouts for instantaneous zero-flicker morphing
  useEffect(() => {
    HERO_POSES.forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, []);

  // Scroll-scrubbed thumbnail highlight (fallback when video unavailable)
  useEffect(() => {
    if (prefersReduced) return;
    if (!useVideoMode) {
      const onScrollFallback = () => {
        const pinTravel = getHeroPinTravel();
        const p = Math.max(0, Math.min(1, window.scrollY / pinTravel));
        const nextPose = Math.min(HERO_POSES.length - 1, Math.floor(p * HERO_POSES.length));
        setPoseIndex(nextPose);
      };
      onScrollFallback();
      window.addEventListener('scroll', onScrollFallback, { passive: true });
      return () => window.removeEventListener('scroll', onScrollFallback);
    }
  }, [prefersReduced, useVideoMode]);

  // Scrub transparent foreground video & thumbnail strip strictly during pinned Hero scroll
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !useVideoMode) return;

    vid.pause();

    if (prefersReduced) {
      try { vid.currentTime = 0; } catch {}
      return;
    }

    let rafId = null;
    let targetTime = 0;
    let smoothTime = 0;

    const getScrollProgress = () => {
      const pinTravel = getHeroPinTravel();
      return Math.max(0, Math.min(1, window.scrollY / pinTravel));
    };

    const tick = () => {
      rafId = null;
      const duration = vid.duration && Number.isFinite(vid.duration) ? vid.duration : 8;
      const maxTime = Math.max(0, duration - 0.04);
      const p = getScrollProgress();
      targetTime = p * maxTime;

      smoothTime += (targetTime - smoothTime) * 0.25;
      if (Math.abs(targetTime - smoothTime) < 0.008) {
        smoothTime = targetTime;
      }

      if (vid.readyState >= 1 && !vid.seeking) {
        if (Math.abs(vid.currentTime - smoothTime) > 0.015) {
          try {
            vid.currentTime = smoothTime;
          } catch {}
        }
      }

      if (Math.abs(targetTime - smoothTime) > 0.008 || vid.seeking) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const p = getScrollProgress();
      const nextStrip = Math.min(HERO_STRIP_PHOTOS.length - 1, Math.floor(p * HERO_STRIP_PHOTOS.length));
      setActiveStripIdx(nextStrip);

      // Subtle lens flash glint right when Jeeva aims camera at viewer during pinned scroll
      const lensFlash = document.getElementById('jpHeroLensFlash');
      if (lensFlash) {
        if (p > 0.26 && p < 0.48) {
          const flashWave = Math.sin(((p - 0.26) / 0.22) * Math.PI);
          lensFlash.style.opacity = String((flashWave * 0.92).toFixed(3));
          lensFlash.style.transform = `translate(-50%, -50%) scale(${(0.6 + flashWave * 0.75).toFixed(3)})`;
        } else {
          lensFlash.style.opacity = '0';
        }
      }

      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onReady = () => {
      vid.pause();
      if (window.scrollY < 4 && vid.currentTime === 0) {
        try { vid.currentTime = 0.01; } catch {}
      }
      onScroll();
    };

    const onCanPlay = () => setVideoReady(true);

    vid.addEventListener('loadedmetadata', onReady);
    vid.addEventListener('loadeddata', onReady);
    vid.addEventListener('canplay', onCanPlay);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    if (vid.readyState >= 1) {
      onReady();
    }
    if (vid.readyState >= 3) {
      setVideoReady(true);
    }

    return () => {
      vid.removeEventListener('loadedmetadata', onReady);
      vid.removeEventListener('loadeddata', onReady);
      vid.removeEventListener('canplay', onCanPlay);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, useVideoMode]);

  // Subtle pointer parallax on desktop
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 90, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 22 });

  const bgTextX = useTransform(springX, [-1, 1], [18, -18]);
  const bgTextY = useTransform(springY, [-1, 1], [10, -10]);
  const personX = useTransform(springX, [-1, 1], [-14, 14]);
  const personY = useTransform(springY, [-1, 1], [-8, 8]);
  const personRotateY = useTransform(springX, [-1, 1], [-3.5, 3.5]);

  // Scroll-based parallax using Framer Motion useScroll (starts after hero sticky unpins)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const scrollBgY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const scrollPersonY = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const scrollStripY = useTransform(scrollYProgress, [0, 1], [0, -8]);

  function getHeroPinTravel() {
    const heroEl = document.getElementById('hero');
    const vpEl = document.getElementById('heroStickyViewport');
    if (heroEl && vpEl) {
      return Math.max(240, heroEl.offsetHeight - vpEl.offsetHeight);
    }
    return 560;
  }

  useEffect(() => {
    if (prefersReduced || isMobileOrCoarse) return;
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;
    const onMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseX.set(Math.max(-1, Math.min(1, nx)));
      mouseY.set(Math.max(-1, Math.min(1, ny)));
    };
    const onLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };
    heroEl.addEventListener('mousemove', onMove, { passive: true });
    heroEl.addEventListener('mouseleave', onLeave, { passive: true });
    return () => {
      heroEl.removeEventListener('mousemove', onMove);
      heroEl.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, isMobileOrCoarse, mouseX, mouseY]);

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

  // Show 5 visible cards centered around activeStripIdx on desktop, or scrollable row
  const currentPose = HERO_POSES[poseIndex];

  return h(
    'div',
    { ref: stageRef, className: 'jp-hero-stage' },

    // Subtle champagne gold studio aura behind cutout
    h('div', { className: 'jp-hero-studio-aura', 'aria-hidden': 'true' }),

    // Layer 1: Giant Editorial Typography Behind Photographer
    h(
      motion.div,
      {
        className: 'jp-hero-backdrop-type',
        'aria-hidden': 'true',
        initial: prefersReduced ? { opacity: 0.9 } : { opacity: 0, scale: 0.9, y: 28 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
        style: {
          x: isMobileOrCoarse || prefersReduced ? 0 : bgTextX,
          y: prefersReduced ? 0 : scrollBgY,
        },
      },
      h(
        motion.div,
        {
          className: 'jp-hero-wordmark-wrap',
          style: { y: isMobileOrCoarse || prefersReduced ? 0 : bgTextY },
        },
        h('span', { className: 'jp-hero-wordmark-sub' }, studioSub.toUpperCase()),
        h('span', { className: 'jp-hero-wordmark-main' }, studioName.toLowerCase())
      )
    ),

    // Layer 2: Realistic Cutout Photographer with Smooth Pose Transitions
    h(
      motion.div,
      {
        className: 'jp-hero-cutout-wrap',
        initial: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 42, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] },
        style: {
          x: isMobileOrCoarse || prefersReduced ? 0 : personX,
          y: prefersReduced ? 0 : scrollPersonY,
          rotateY: isMobileOrCoarse || prefersReduced ? 0 : personRotateY,
        },
      },
      h(
        motion.div,
        {
          className: 'jp-hero-cutout-float',
          style: { y: isMobileOrCoarse || prefersReduced ? 0 : personY },
          animate: prefersReduced
            ? {}
            : {
                y: [0, -7, 0],
              },
          transition: {
            duration: 5.2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        },
        useVideoMode
          ? h(
              React.Fragment,
              null,
              !videoReady &&
                h('img', {
                  src: 'images/hero-photographer-1.png',
                  alt: 'Jeeva — Fine-Art Wedding Photographer Portrait',
                  className: 'jp-hero-cutout-img',
                  draggable: false,
                }),
              h(
                'video',
                {
                  ref: videoRef,
                  className: `jp-hero-cutout-img jp-hero-cutout-video ${videoReady ? 'is-ready' : ''}`,
                  style: { opacity: videoReady ? 1 : 0 },
                  muted: true,
                  playsInline: true,
                  preload: 'auto',
                  poster: 'images/hero-photographer-1.png',
                  'aria-label': 'Jeeva — Scroll-Animated Fine-Art Photographer',
                  onCanPlay: () => setVideoReady(true),
                  onLoadedData: () => setVideoReady(true),
                  onError: () => setUseVideoMode(false),
                },
                h('source', { src: 'images/jeeva-photographer-transparent.webm', type: 'video/webm' })
              )
            )
          : h(
              AnimatePresence,
              { mode: 'sync' },
              h(motion.img, {
                key: currentPose.src,
                src: currentPose.src,
                alt: currentPose.alt,
                className: 'jp-hero-cutout-img',
                draggable: false,
                initial: prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.975, y: 8, filter: 'blur(3px)' },
                animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
                exit: prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.02, y: -6, filter: 'blur(3px)' },
                transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
              })
            ),
        // Camera shutter lens flash glint triggered when scroll begins
        h('div', { id: 'jpHeroLensFlash', className: 'jp-hero-lens-flash', 'aria-hidden': 'true' })
      ),
      // Pose dots shown only in static fallback mode
      !useVideoMode &&
        h(
          motion.div,
          {
            className: 'jp-hero-pose-pills',
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.55, duration: 0.6 },
          },
          HERO_POSES.map((pose, idx) =>
            h(
              'button',
              {
                key: pose.src,
                type: 'button',
                className: `jp-pose-dot ${idx === poseIndex ? 'active' : ''}`,
                onClick: () => setPoseIndex(idx),
                'aria-label': `Show photographer pose ${idx + 1}`,
                title: pose.caption,
              },
              h('span', { className: 'jp-pose-dot-inner' })
            )
          )
        )
    ),

    // Layer 3: Horizontal Photography Thumbnail Strip Below Character
    h(
      motion.div,
      {
        className: 'jp-hero-strip-wrap',
        initial: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 26 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1] },
        style: { y: prefersReduced ? 0 : scrollStripY },
      },
      h(
        'div',
        { className: 'jp-hero-strip-track', role: 'list', 'aria-label': 'Featured Wedding Photography Strip' },
        HERO_STRIP_PHOTOS.map((photo, idx) => {
          const isActive = idx === activeStripIdx;
          const dist = Math.abs(idx - activeStripIdx);
          return h(
            motion.button,
            {
              key: photo.src,
              type: 'button',
              role: 'listitem',
              className: `jp-strip-card ${isActive ? 'is-active' : ''}`,
              onClick: () => openPhotoLightbox(idx),
              onMouseEnter: () => setActiveStripIdx(idx),
              animate: prefersReduced
                ? {}
                : {
                    scale: isActive ? 1.07 : dist === 1 ? 0.98 : 0.93,
                    opacity: isActive ? 1 : dist === 1 ? 0.84 : 0.62,
                    y: isActive ? -5 : 0,
                  },
              whileHover: prefersReduced ? {} : { scale: 1.08, opacity: 1, y: -6 },
              transition: { type: 'spring', stiffness: 260, damping: 22 },
              'aria-label': `Preview ${photo.title}`,
            },
            h('img', {
              src: photo.src,
              alt: photo.title,
              className: 'jp-strip-img',
              loading: 'eager',
              draggable: false,
            }),
            h(
              'span',
              { className: 'jp-strip-caption' },
              photo.categoryLabel
            )
          );
        })
      )
    )
  );
}

/* ============================================================================
   ANIMATION 2: ABOUT SECTION — FLOATING FOUNDER 3D STAGE
   ============================================================================ */
function AboutFloatingFounder() {
  const stageRef = useRef(null);
  const founderWrapRef = useRef(null);
  const cardsRef = useRef([]);
  const [founderName, setFounderName] = useState('Jeeva');
  const [founderRole, setFounderRole] = useState('Founder & Lead Artist');
  const prefersReduced = useReducedMotion();
  const isMobileOrCoarse = useIsCoarsePointer();

  // Sync founder identity with JeevaDB if updated via Admin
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

  // Subtle 3D stage tilt on mouse move (desktop)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-1, 1], [5, -5]), { stiffness: 120, damping: 20 });
  const tiltY = useSpring(useTransform(pointerX, [-1, 1], [-6, 6]), { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (prefersReduced || isMobileOrCoarse) return;
    const el = stageRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));
    };
    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };
    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave, { passive: true });
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, isMobileOrCoarse, pointerX, pointerY]);

  // Scroll-scrubbed transition from Hero profile icon -> Standing position + GSAP parallax
  const [founderLanded, setFounderLanded] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setFounderLanded(true);
      return;
    }

    let rafId = null;

    const updateJourney = () => {
      rafId = null;
      const badge = document.getElementById('heroFounderProfileBadge');
      const badgeImg = badge ? badge.querySelector('.jp-hero-profile-img') : null;
      const targetImg = stageRef.current ? stageRef.current.querySelector('.jp-founder-fullbody-img') : null;
      const ghost = document.getElementById('jpScrollingFounderGhost');
      const lensFlash = document.getElementById('jpHeroLensFlash');

      if (!badge || !badgeImg || !targetImg || !stageRef.current || !ghost) return;

      const heroEl = document.getElementById('hero');
      const vpEl = document.getElementById('heroStickyViewport');
      const pinTravel = heroEl && vpEl ? Math.max(240, heroEl.offsetHeight - vpEl.offsetHeight) : 560;

      const stageRect = stageRef.current.getBoundingClientRect();
      const targetStageDocTop = stageRect.top + window.scrollY;
      // Launch profile-to-standing transition right after sticky Hero unpins
      const startScroll = pinTravel + 8;
      const endScroll = Math.max(startScroll + 240, targetStageDocTop - Math.max(90, window.innerHeight * 0.32));
      const rawP = Math.max(0, Math.min(1, (window.scrollY - startScroll) / (endScroll - startScroll)));
      // Smooth easeInOutQuad
      const p = rawP < 0.5 ? 2 * rawP * rawP : 1 - Math.pow(-2 * rawP + 2, 2) / 2;

      if (rawP <= 0.015) {
        badgeImg.style.opacity = '1';
        badge.classList.remove('is-launched');
        ghost.style.opacity = '0';
        targetImg.style.opacity = '0';
        setFounderLanded(false);
      } else if (rawP < 0.96) {
        badgeImg.style.opacity = '0';
        badge.classList.add('is-launched');
        targetImg.style.opacity = '0';

        const bRect = badgeImg.getBoundingClientRect();
        const tRect = targetImg.getBoundingClientRect();
        const bCx = bRect.left + bRect.width / 2;
        const bCy = bRect.top + bRect.height / 2;
        const tCx = tRect.left + tRect.width / 2;
        const tCy = tRect.top + tRect.height / 2;

        const cx = bCx + (tCx - bCx) * p;
        const cy = bCy + (tCy - bCy) * p;
        const w = bRect.width + (tRect.width - bRect.width) * p;
        const hPx = bRect.height + (tRect.height - bRect.height) * p;

        ghost.style.width = `${w.toFixed(1)}px`;
        ghost.style.height = `${hPx.toFixed(1)}px`;
        ghost.style.transform = `translate3d(${(cx - w / 2).toFixed(1)}px, ${(cy - hPx / 2).toFixed(1)}px, 0)`;
        ghost.style.opacity = '1';

        setFounderLanded(rawP >= 0.74);
      } else {
        badgeImg.style.opacity = '0';
        badge.classList.add('is-launched');
        ghost.style.opacity = '0';
        targetImg.style.opacity = '1';
        setFounderLanded(true);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateJourney);
      }
    };

    updateJourney();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    // Also attach GSAP ScrollTrigger listener if loaded for scroll sync
    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.addEventListener('refresh', scheduleUpdate);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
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

    // Decorative editorial halo & 3D stage ring behind the founder
    h('div', { className: 'jp-founder-arch-glow', 'aria-hidden': 'true' }),
    h('div', { className: 'jp-founder-3d-ring', 'aria-hidden': 'true' }),

    // Desktop & Tablet 3D Interactive Stage Container
    h(
      motion.div,
      {
        className: 'jp-founder-scene',
        style:
          isMobileOrCoarse || prefersReduced
            ? {}
            : {
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
              },
      },

      // Center Full-Body Founder Cutout (fixed geometry for pixel-exact scroll handoff)
      h(
        'div',
        {
          ref: founderWrapRef,
          className: 'jp-founder-center-wrap',
        },
        h(
          'div',
          { className: 'jp-founder-float-inner' },
          h('img', {
            src: 'images/founder-fullbody.png',
            alt: 'Jeeva — Founder & Lead Wedding Photographer (Full Body)',
            className: 'jp-founder-fullbody-img',
            loading: 'eager',
            draggable: false,
          })
        ),
        h('div', { className: 'jp-founder-ground-shadow', 'aria-hidden': 'true' }),
        h(
          motion.div,
          {
            className: 'jp-founder-nameplate',
            animate: { opacity: founderLanded ? 1 : 0.35, y: founderLanded ? 0 : 8 },
            transition: { duration: 0.4 },
          },
          h('span', { className: 'jp-founder-badge-name' }, founderName),
          h('span', { className: 'jp-founder-badge-role' }, founderRole)
        )
      ),

      // 4 Surrounding Floating 3D Information Cards (fan out as founder arrives)
      h(
        motion.div,
        {
          className: 'jp-floating-cards-layer',
          initial: 'hidden',
          animate: founderLanded ? 'visible' : 'hidden',
        },
        FOUNDER_CARDS.map((card, index) =>
          h(
            motion.div,
            {
              key: card.id,
              ref: (el) => {
                cardsRef.current[index] = el;
              },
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
                animate: prefersReduced || isMobileOrCoarse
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

    // Filmstrip Timecode Ruler Baseline (inspired by reference video)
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

function FounderScrollGhost() {
  return h(
    'div',
    { id: 'jpScrollingFounderGhost', className: 'jp-scrolling-founder-ghost' },
    h('img', {
      src: 'images/founder-fullbody.png',
      alt: '',
      className: 'jp-scrolling-founder-img',
      draggable: false,
    })
  );
}

/* ============================================================================
   MOUNT REACT ROOTS CLEANLY
   ============================================================================ */
function mountMotionSections() {
  const heroMount = document.getElementById('heroPhotographerStage');
  if (heroMount) {
    createRoot(heroMount).render(h(HeroPhotographerStage));
  }

  const ghostMount = document.getElementById('founderScrollGhostMount');
  if (ghostMount) {
    createRoot(ghostMount).render(h(FounderScrollGhost));
  }

  const aboutMount = document.getElementById('aboutFloatingFounderMount');
  if (aboutMount) {
    createRoot(aboutMount).render(h(AboutFloatingFounder));
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountMotionSections);
} else {
  mountMotionSections();
}
