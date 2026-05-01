"use client";

import { useEffect, useRef } from "react";
import styles from "@/styles/sections/gradientBand.module.css";

const DEFAULT_BALL_SRC = "/images/ball_1.svg";

/* Эхлэх байрлал (wrap-ийн хэмжээний %-иар) */
const OX_A = 0.22, OY_A = 0.35;
const OX_B = 0.82, OY_B = 0.62;

const SPEED = 0.045; /* px/ms */
const SPIN  = 0.012; /* deg/ms */

function makeBody(x, y, vx, vy, spin) {
  /* dx/dy нь эхлэх origin-оос хөдөлгөөний offset — transform-д ашиглана */
  return { x, y, dx: 0, dy: 0, vx, vy, angle: 0, spin };
}

function stepBody(body, dt, w, h, r) {
  body.dx += body.vx * dt;
  body.dy += body.vy * dt;
  body.angle += body.spin * dt;

  /* Хана тусгал — dx/dy-г origin-тай нэмж бодно */
  const ax = body.x + body.dx;
  const ay = body.y + body.dy;

  if (ax - r < 0)   { body.dx = r - body.x;       body.vx =  Math.abs(body.vx); }
  if (ax + r > w)   { body.dx = w - r - body.x;   body.vx = -Math.abs(body.vx); }
  if (ay - r < 0)   { body.dy = r - body.y;        body.vy =  Math.abs(body.vy); }
  if (ay + r > h)   { body.dy = h - r - body.y;    body.vy = -Math.abs(body.vy); }
}

export default function GradientBandBalls({ ballSrc = DEFAULT_BALL_SRC }) {
  const wrapRef = useRef(null);
  const refA    = useRef(null);
  const refB    = useRef(null);
  const rafRef  = useRef(null);
  const sRef    = useRef(null); /* { bodies, w, h, r, lastTs, scrolling, scrollTimer } */

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    /* ── Init (getBoundingClientRect нэг л удаа ашиглана) ─────── */
    function init() {
      const rect = wrap.getBoundingClientRect();
      const w = rect.width, h = rect.height;
      const r = Math.min(w, h) * 0.22;
      const bodies = [
        makeBody(w * OX_A, h * OY_A,  SPEED,         SPEED * 0.7,   SPIN),
        makeBody(w * OX_B, h * OY_B, -SPEED,        -SPEED * 0.8,  -SPIN * 0.9),
      ];
      sRef.current = { bodies, w, h, r, lastTs: null, scrolling: false, scrollTimer: null };

      /* Origin байрлалыг нэг удаа CSS left/top-оор тогтооно — tick-т хүрэхгүй */
      if (refA.current) {
        refA.current.style.left = `${w * OX_A}px`;
        refA.current.style.top  = `${h * OY_A}px`;
      }
      if (refB.current) {
        refB.current.style.left = `${w * OX_B}px`;
        refB.current.style.top  = `${h * OY_B}px`;
      }
    }

    /* ── Зөвхөн transform — layout trigger байхгүй ───────────── */
    function applyTransforms() {
      const [a, b] = sRef.current.bodies;
      if (refA.current)
        refA.current.style.transform = `translate3d(${a.dx}px,${a.dy}px,0) rotate(${a.angle | 0}deg)`;
      if (refB.current)
        refB.current.style.transform = `translate3d(${b.dx}px,${b.dy}px,0) rotate(${b.angle | 0}deg)`;
    }

    /* ── Animation loop — getBoundingClientRect дуудахгүй ──────── */
    function tick(ts) {
      const s = sRef.current;
      if (!s) { rafRef.current = requestAnimationFrame(tick); return; }

      if (s.lastTs === null) { s.lastTs = ts; rafRef.current = requestAnimationFrame(tick); return; }

      const rawDt = ts - s.lastTs;
      s.lastTs = ts;

      if (s.scrolling) {
        /* Scroll идэвхтэй үед frame-ийг алгасана — зөвхөн loop амьд байлгана */
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(rawDt, 32); /* cap — tab ауж ирвэл leap хийхгүй */
      for (const b of s.bodies) stepBody(b, dt, s.w, s.h, s.r);
      applyTransforms();

      rafRef.current = requestAnimationFrame(tick);
    }

    function startLoop() { if (!rafRef.current) rafRef.current = requestAnimationFrame(tick); }
    function stopLoop()  { if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; } }

    /* Scroll эхлэхэд loop-ийг зогсоохгүй, зөвхөн s.scrolling = true болгоно */
    function onScroll() {
      const s = sRef.current;
      if (!s) return;
      s.scrolling = true;
      clearTimeout(s.scrollTimer);
      s.scrollTimer = setTimeout(() => { if (sRef.current) sRef.current.scrolling = false; }, 200);
    }

    /* IntersectionObserver — viewport-д орсон үед л animate */
    const io = new IntersectionObserver(
      ([e]) => { e.isIntersecting ? startLoop() : stopLoop(); },
      { threshold: 0 }
    );
    io.observe(wrap);

    /* ResizeObserver — size cache шинэчлэх, getBoundingClientRect ашиглана (tick-д биш) */
    const ro = new ResizeObserver((entries) => {
      const s = sRef.current;
      if (!s) return;
      const e = entries[0];
      const w = e.contentRect.width;
      const h = e.contentRect.height;
      if (w < 40 || h < 40) return;
      s.w = w; s.h = h;
      s.r = Math.min(w, h) * 0.22;
      /* Origin байрлалыг бас шинэчлэх */
      if (refA.current) { refA.current.style.left = `${w * OX_A}px`; refA.current.style.top = `${h * OY_A}px`; }
      if (refB.current) { refB.current.style.left = `${w * OX_B}px`; refB.current.style.top = `${h * OY_B}px`; }
    });
    ro.observe(wrap);

    window.addEventListener("scroll", onScroll, { passive: true });

    init();

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(sRef.current?.scrollTimer);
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
