"use client";

import { useEffect, useRef } from "react";
import styles from "@/styles/sections/gradientBand.module.css";

const DEFAULT_BALL_SRC = "/images/ball_1.svg";
const DEFAULT_ORIGIN_A = { x: 0.22, y: 0.35 };
const DEFAULT_ORIGIN_B = { x: 0.82, y: 0.62 };

const SPEED = 0.045;   // px/ms хурд
const SPIN  = 0.012;   // deg/ms эргэлт

function makeBody(ox, oy, vx, vy, spin) {
  return { x: ox, y: oy, vx, vy, angle: 0, spin };
}

function initBodies(w, h) {
  return [
    makeBody(w * DEFAULT_ORIGIN_A.x, h * DEFAULT_ORIGIN_A.y,  SPEED, SPEED * 0.7,  SPIN),
    makeBody(w * DEFAULT_ORIGIN_B.x, h * DEFAULT_ORIGIN_B.y, -SPEED, -SPEED * 0.8, -SPIN * 0.9),
  ];
}

function clamp(v, r, max) {
  if (v - r < 0)   { return [r,       Math.abs]; }
  if (v + r > max) { return [max - r, Math.abs]; }
  return [v, null];
}

function stepBody(body, dt, w, h, r) {
  body.x += body.vx * dt;
  body.y += body.vy * dt;
  body.angle += body.spin * dt;

  const [nx, flipX] = clamp(body.x, r, w);
  if (flipX) body.vx = flipX(body.vx);
  body.x = nx;

  const [ny, flipY] = clamp(body.y, r, h);
  if (flipY) body.vy = flipY(body.vy);
  body.y = ny;
}

/**
 * OUR SERVICES gradient блокын ард хоёр бөмбөг — JS physics.
 */
export default function GradientBandBalls({ ballSrc = DEFAULT_BALL_SRC }) {
  const wrapRef  = useRef(null);
  const refA     = useRef(null);
  const refB     = useRef(null);
  const rafRef   = useRef(null);
  const stateRef = useRef(null);   // { bodies, w, h, r, lastTs, scrolling, scrollTimer }

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    // --- Хэмжээ ---
    function getSize() {
      const rect = wrap.getBoundingClientRect();
      return { w: rect.width, h: rect.height };
    }

    function initState() {
      const { w, h } = getSize();
      const r = Math.min(w, h) * 0.22;
      stateRef.current = {
        bodies: initBodies(w, h),
        w, h, r,
        lastTs: null,
        scrolling: false,
        scrollTimer: null,
      };
    }

    function applyTransforms() {
      const s = stateRef.current;
      if (!s) return;
      const [a, b] = s.bodies;
      if (refA.current) {
        refA.current.style.left  = `${a.x}px`;
        refA.current.style.top   = `${a.y}px`;
        refA.current.style.transform = `translate(-50%,-50%) rotate(${a.angle}deg)`;
      }
      if (refB.current) {
        refB.current.style.left  = `${b.x}px`;
        refB.current.style.top   = `${b.y}px`;
        refB.current.style.transform = `translate(-50%,-50%) rotate(${b.angle}deg)`;
      }
    }

    function tick(ts) {
      const s = stateRef.current;
      if (!s) { rafRef.current = requestAnimationFrame(tick); return; }

      const { w, h } = getSize();
      if (w < 40 || h < 40) { rafRef.current = requestAnimationFrame(tick); return; }

      // Хэмжээ өөрчлөгдсөн бол sync
      if (Math.abs(w - s.w) > 2 || Math.abs(h - s.h) > 2) {
        s.w = w; s.h = h;
        s.r = Math.min(w, h) * 0.22;
      }

      if (s.lastTs === null) { s.lastTs = ts; rafRef.current = requestAnimationFrame(tick); return; }
      const rawDt = ts - s.lastTs;
      s.lastTs = ts;

      // Scroll идэвхтэй үед fps-ийг 20 болгох
      const dt = s.scrolling ? Math.min(rawDt, 50) : Math.min(rawDt, 16.7);
      if (s.scrolling && rawDt < 50) { rafRef.current = requestAnimationFrame(tick); return; }

      for (const body of s.bodies) stepBody(body, dt, s.w, s.h, s.r);
      applyTransforms();

      rafRef.current = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    }

    // --- Scroll throttle ---
    function markScrolling() {
      const s = stateRef.current;
      if (!s) return;
      s.scrolling = true;
      clearTimeout(s.scrollTimer);
      s.scrollTimer = setTimeout(() => { if (stateRef.current) stateRef.current.scrolling = false; }, 150);
    }

    // --- IntersectionObserver: зөвхөн viewport-д байхад animate ---
    const io = new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? startLoop() : stopLoop(); },
      { threshold: 0 }
    );
    io.observe(wrap);

    // --- ResizeObserver ---
    const ro = new ResizeObserver(() => {
      const s = stateRef.current;
      if (!s) return;
      const { w, h } = getSize();
      s.w = w; s.h = h;
      s.r = Math.min(w, h) * 0.22;
    });
    ro.observe(wrap);

    window.addEventListener("scroll", markScrolling, { passive: true });

    initState();

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", markScrolling);
      if (stateRef.current?.scrollTimer) clearTimeout(stateRef.current.scrollTimer);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.ballsLayer} aria-hidden>
      <div ref={refA} className={styles.ballMotion}>
        <img src={ballSrc} alt="" draggable={false} />
      </div>
      <div ref={refB} className={`${styles.ballMotion} ${styles.ballMotionSecond}`}>
        <img src={ballSrc} alt="" draggable={false} />
      </div>
    </div>
  );
}
