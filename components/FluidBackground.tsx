import React, { useEffect, useRef } from 'react';
import { MenuType } from '../types';

interface FluidBackgroundProps {
  activeMenu: MenuType;
  isMobile: boolean;
}

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export const FluidBackground: React.FC<FluidBackgroundProps> = ({ activeMenu, isMobile }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const getThemePalette = (menu: MenuType): { primary: string; secondary: string; dark: string } => {
    switch (menu) {
      case 'kitchen':
        return {
          primary: 'rgba(255, 0, 51, 0.24)',
          secondary: 'rgba(180, 12, 36, 0.18)',
          dark: 'rgba(60, 4, 12, 0.14)',
        };
      case 'bar':
        return {
          primary: 'rgba(51, 102, 255, 0.24)',
          secondary: 'rgba(20, 60, 200, 0.18)',
          dark: 'rgba(6, 18, 65, 0.14)',
        };
      case 'special-bar':
        return {
          primary: 'rgba(147, 51, 234, 0.24)',
          secondary: 'rgba(192, 38, 211, 0.16)',
          dark: 'rgba(48, 8, 80, 0.14)',
        };
      default:
        return {
          primary: 'rgba(255, 0, 51, 0.24)',
          secondary: 'rgba(180, 12, 36, 0.18)',
          dark: 'rgba(60, 4, 12, 0.14)',
        };
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    mouseRef.current.targetX = width / 2;
    mouseRef.current.targetY = height / 2;
    mouseRef.current.x = width / 2;
    mouseRef.current.y = height / 2;

    const palette = getThemePalette(activeMenu);
    const totalBubbles = isMobile ? 3 : 4;
    const bubbles: Bubble[] = [];

    for (let i = 0; i < totalBubbles; i++) {
      const radius = isMobile ? Math.random() * 110 + 140 : Math.random() * 180 + 260;
      const x = Math.random() * width;
      const y = Math.random() * height;
      const vx = (Math.random() - 0.5) * (isMobile ? 0.3 : 0.55);
      const vy = (Math.random() - 0.5) * (isMobile ? 0.3 : 0.55);
      const colorType = i % 3;
      const color =
        colorType === 0 ? palette.primary : colorType === 1 ? palette.secondary : palette.dark;

      bubbles.push({ x, y, vx, vy, radius, color });
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const currentPalette = getThemePalette(activeMenu);

      bubbles.forEach((b, idx) => {
        const colorType = idx % 3;
        b.color =
          colorType === 0
            ? currentPalette.primary
            : colorType === 1
            ? currentPalette.secondary
            : currentPalette.dark;

        if (!prefersReducedMotion) {
          b.x += b.vx;
          b.y += b.vy;

          if (b.x - b.radius < 0) {
            b.x = b.radius;
            b.vx *= -1;
          } else if (b.x + b.radius > width) {
            b.x = width - b.radius;
            b.vx *= -1;
          }

          if (b.y - b.radius < 0) {
            b.y = b.radius;
            b.vy *= -1;
          } else if (b.y + b.radius > height) {
            b.y = height - b.radius;
            b.vy *= -1;
          }

          if (!isMobile) {
            const dx = mouseRef.current.x - b.x;
            const dy = mouseRef.current.y - b.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance > 1 && distance < 650) {
              const force = (650 - distance) / 48000;
              b.vx += (dx / distance) * force;
              b.vy += (dy / distance) * force;

              const currentSpeed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
              if (currentSpeed > 1.2) {
                b.vx = (b.vx / currentSpeed) * 1.2;
                b.vy = (b.vy / currentSpeed) * 1.2;
              }
            }
          }
        }

        const gradient = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        gradient.addColorStop(0, b.color);
        gradient.addColorStop(0.55, b.color.replace(/[\d.]+\)$/, '0.08)'));
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [activeMenu, isMobile]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden select-none pointer-events-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute inset-0"
        style={{ filter: 'blur(48px)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/60 via-[#070709]/40 to-[#070709]/95" />
    </div>
  );
};
