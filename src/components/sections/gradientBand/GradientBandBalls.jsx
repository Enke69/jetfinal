"use client";

import { useEffect, useRef } from "react";
import styles from "@/styles/sections/gradientBand.module.css";

const DEFAULT_BALL_SRC = "/images/ball_1.svg";

/** Эхлэх төвийн байрлал — хэсгийн өргөн/өндрийн 0…1 харьцаа (props-оор солих боломжтой) */
const DEFAULT_ORIGIN_A = { x: 0.22, y: 0.35 };
const DEFAULT_ORIGIN_B = { x: 0.82, y: 0.62 };

/** Зурагны илэрхий хэмжээ (диаметр) — жижиг хэсэгт багтахаар бууруулна */
const BALL_DIAMETER_PX = 450;

/** Хөдөлгөөний ерөнхий хурд (1 = анхны түвшин) */
const BALL_SPEED_SCALE = 0.32;

function ballRadiusFromViewport(w, h) {
  const short = Math.min(w, h);
  const d = Math.min(BALL_DIAMETER_PX, short * 0.98);
  return Math.max(48, d / 2);
}

function clampCenter(px, py, r, w, h) {
  return {
    x: Math.max(r, Math.min(w - r, px)),
    y: Math.max(r, Math.min(h - r, py)),
  };
}

function clampWall(p, r, w, h, restitution) {
  if (p.x < r) {
    p.x = r;
    p.vx = Math.abs(p.vx) * restitution;
  } else if (p.x > w - r) {
    p.x = w - r;
    p.vx = -Math.abs(p.vx) * restitution;
  }
  if (p.y < r) {
    p.y = r;
    p.vy = Math.abs(p.vy) * restitution;
  } else if (p.y > h - r) {
    p.y = h - r;
    p.vy = -Math.abs(p.vy) * restitution;
  }
}

/** Хөдөлгөөний замын уртаар өнхрүүлэх мэт эргэлт (градус) — хурдтай уялдуулсан */
function stepBodySpin(p, r, dt) {
  if (r < 1 || dt <= 0) return;
  const ds = Math.hypot(p.vx * dt, p.vy * dt);
  const deg = (ds / r) * (180 / Math.PI) * 0.88;
  p.angleDeg += deg * p.spinDir;
}

/**
 * OUR SERVICES gradient блокын ард хоёр бөмбөг — зөвхөн ханатай мөргөлдөнө (хоорондоо огтлолцоно).
 * @param {object} [props]
 * @param {string} [props.ballSrc]
 * @param {{ x?: number, y?: number }} [props.initialBallA] — төвийн x,y нь 0…1 (өргөн/өндрийн харьцаа)
 * @param {{ x?: number, y?: number }} [props.initialBallB]
 */
export default function GradientBandBalls({
  ballSrc = DEFAULT_BALL_SRC,
  initialBallA,
  initialBallB,
}) {
  const layerRef = useRef(null);
  const motionARef = useRef(null);
  const motionBRef = useRef(null);
  const rafRef = useRef(0);
  const lastTRef = useRef(0);

  useEffect(() => {
    const layer = layerRef.current;
    const shellA = motionARef.current;
    const shellB = motionBRef.current;
    if (!layer || !shellA || !shellB) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      shellA.style.opacity = "0.22";
      shellB.style.opacity = "0.18";
      shellA.style.transform = "translate(12%, 18%) scale(1)";
      shellB.style.transform = "translate(72%, 55%) scale(0.92)";
      return;
    }

    const restWall = 0.985;

    const originA = { ...DEFAULT_ORIGIN_A, ...initialBallA };
    const originB = { ...DEFAULT_ORIGIN_B, ...initialBallB };

    const makeBody = (x, y, vx, vy, spinDir) => ({
      x,
      y,
      vx,
      vy,
      angleDeg: Math.random() * 360,
      spinDir,
    });

    const initState = (w, h, r) => {
      const speed = Math.min(w, h) * 0.14 * BALL_SPEED_SCALE;
      const ca = clampCenter(originA.x * w, originA.y * h, r, w, h);
      const cb = clampCenter(originB.x * w, originB.y * h, r, w, h);
      return {
        r,
        a: makeBody(ca.x, ca.y, speed * 0.95, speed * 0.42, 1),
        b: makeBody(cb.x, cb.y, -speed * 0.88, -speed * 0.5, -1),
      };
    };

    let state = null;

    const applyTransforms = () => {
      if (!state) return;
      const { r, a, b } = state;
      const d = r * 2;
      shellA.style.width = `${d}px`;
      shellA.style.height = `${d}px`;
      shellB.style.width = `${d}px`;
      shellB.style.height = `${d}px`;
      shellA.style.transform = `translate3d(${a.x - r}px, ${a.y - r}px, 0) rotate(${a.angleDeg}deg)`;
      shellB.style.transform = `translate3d(${b.x - r}px, ${b.y - r}px, 0) rotate(${b.angleDeg}deg)`;
    };

    const tick = (t) => {
      const last = lastTRef.current || t;
      let dt = (t - last) / 1000;
      lastTRef.current = t;
      dt = Math.min(dt, 1 / 30);

      const rect = layer.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w < 40 || h < 40) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const r = ballRadiusFromViewport(w, h);
      if (!state) {
        state = initState(w, h, r);
      }

      const s = state;
      const sub = 3;
      const subDt = dt / sub;
      for (let i = 0; i < sub; i++) {
        s.a.x += s.a.vx * subDt;
        s.a.y += s.a.vy * subDt;
        s.b.x += s.b.vx * subDt;
        s.b.y += s.b.vy * subDt;
        stepBodySpin(s.a, s.r, subDt);
        stepBodySpin(s.b, s.r, subDt);
        clampWall(s.a, s.r, w, h, restWall);
        clampWall(s.b, s.r, w, h, restWall);
      }

      const minSpeed = Math.min(w, h) * 0.045 * BALL_SPEED_SCALE;
      const cap = Math.min(w, h) * 0.38 * BALL_SPEED_SCALE;
      for (const p of [s.a, s.b]) {
        const sp = Math.hypot(p.vx, p.vy);
        if (sp < minSpeed && sp > 1e-6) {
          const k = minSpeed / sp;
          p.vx *= k;
          p.vy *= k;
        }
        if (sp > cap) {
          const k = cap / sp;
          p.vx *= k;
          p.vy *= k;
        }
      }

      applyTransforms();
      rafRef.current = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      const rect = layer.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w < 40 || h < 40) return;
      const r = ballRadiusFromViewport(w, h);
      state = initState(w, h, r);
      applyTransforms();
    });
    ro.observe(layer);

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [
    ballSrc,
    initialBallA?.x,
    initialBallA?.y,
    initialBallB?.x,
    initialBallB?.y,
  ]);

  return (
    <div className={styles.ballsLayer} ref={layerRef} aria-hidden>
      <div ref={motionARef} className={styles.ballMotion}>
        <img src={ballSrc} alt="" draggable={false} />
      </div>
      <div ref={motionBRef} className={`${styles.ballMotion} ${styles.ballMotionSecond}`}>
        <img src={ballSrc} alt="" draggable={false} />
      </div>
    </div>
  );
}
