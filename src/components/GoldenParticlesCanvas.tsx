import { useEffect, useRef } from 'react';
import { ThemeMode } from '../types/wishlist';

interface GoldenParticlesCanvasProps {
  theme: ThemeMode;
  celebrationSignal: number;
  milestoneSignal: number;
}

interface AmbientParticle {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  vAngle: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

const CONFETTI_COLORS = [
  '#F3D37A',
  '#D4AF37',
  '#FCEBB6',
  '#B88B28',
  '#E5C158',
  '#FFF6DB',
];

export function GoldenParticlesCanvas({
  theme,
  celebrationSignal,
  milestoneSignal,
}: GoldenParticlesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  const spawnConfetti = (count: number, spreadFullWidth: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = window.innerWidth;
    const height = window.innerHeight;

    for (let i = 0; i < count; i++) {
      const originX = spreadFullWidth
        ? Math.random() * width
        : width * 0.5 + (Math.random() - 0.5) * Math.min(width * 0.6, 360);
      const originY = spreadFullWidth
        ? -20 - Math.random() * 140
        : height * 0.34 + (Math.random() - 0.5) * 80;

      confettiRef.current.push({
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * (spreadFullWidth ? 4.5 : 8.5),
        vy: spreadFullWidth
          ? 2.2 + Math.random() * 4.2
          : -4.5 - Math.random() * 6.5,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 8,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.22,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        alpha: 1,
        life: 0,
        maxLife: spreadFullWidth ? 200 + Math.random() * 90 : 120 + Math.random() * 50,
      });
    }
  };

  useEffect(() => {
    if (celebrationSignal > 0) {
      spawnConfetti(115, true);
      const timer = window.setTimeout(() => spawnConfetti(65, false), 320);
      return () => clearTimeout(timer);
    }
  }, [celebrationSignal]);

  useEffect(() => {
    if (milestoneSignal > 0) {
      spawnConfetti(42, false);
    }
  }, [milestoneSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = width < 640 ? 24 : 42;
    const particles: AmbientParticle[] = Array.from(
      { length: particleCount },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.1 + Math.random() * 2.1,
        vy: 0.18 + Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.18,
        alpha: 0.14 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
      })
    );

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';

      // Ambient floating gold dust
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.y -= p.vy;
          p.x += p.vx + Math.sin(tick + p.phase) * 0.15;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const pulseAlpha =
          p.alpha * (0.75 + 0.25 * Math.sin(tick * 1.4 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(243, 211, 122, ${pulseAlpha.toFixed(3)})`
          : `rgba(176, 134, 24, ${(pulseAlpha * 0.72).toFixed(3)})`;
        ctx.fill();
      }

      // Celebratory gold confetti
      const activeConfetti = confettiRef.current;
      for (let i = activeConfetti.length - 1; i >= 0; i--) {
        const c = activeConfetti[i];
        c.life += 1;
        c.vy += 0.13;
        c.vx *= 0.992;
        c.x += c.vx;
        c.y += c.vy;
        c.angle += c.vAngle;
        c.alpha = Math.max(0, 1 - Math.pow(c.life / c.maxLife, 2));

        if (c.life >= c.maxLife || c.y > height + 40) {
          activeConfetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = c.alpha;
        ctx.translate(c.x, c.y);
        ctx.rotate(c.angle);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}
