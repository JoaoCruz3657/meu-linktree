"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  blur: number;
  angle: number;
  amplitude: number;
}

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const layers = [
      { count: 20, speed: 0.8, opacity: 0.4, blur: 0 },
      { count: 20, speed: 0.5, opacity: 0.3, blur: 1 },
      { count: 10, speed: 0.2, opacity: 0.15, blur: 2 },
    ];

    const particles: Particle[] = [];

    layers.forEach(layer => {
      for (let i = 0; i < layer.count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 3 + 1,
          speed: layer.speed,
          opacity: layer.opacity,
          blur: layer.blur,
          angle: Math.random() * Math.PI * 2,
          amplitude: Math.random() * 20 + 10,
        });
      }
    });

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        ctx.beginPath();
        ctx.filter = `blur(${p.blur}px)`;

        const xPos = p.x + Math.sin(p.angle) * p.amplitude;
        ctx.arc(xPos, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(155, 93, 229, ${p.opacity})`;
        ctx.fill();

        p.y += p.speed;
        p.angle += 0.01;

        if (p.y > height) {
          p.y = -p.size;
          p.x = Math.random() * width;
        }
      });

      ctx.filter = "none";
      requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        zIndex: -1,
      }}
    />
  );
}
