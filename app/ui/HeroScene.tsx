"use client";

import React from "react";
import { useEffect, useRef } from "react";

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const drawingCanvas = canvas;
    const ctx = context;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nodes = Array.from({ length: 38 }, (_, index) => ({
      x: (index * 97) % 1000,
      y: (index * 151) % 700,
      radius: 1.5 + (index % 4) * 0.7,
      phase: index * 0.37,
      role: index % 9 === 0 ? "device" : index % 7 === 0 ? "chain" : "relay",
    }));

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = drawingCanvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      drawingCanvas.width = Math.floor(width * ratio);
      drawingCanvas.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function drawDevice(x: number, y: number, label: string, accent: string) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = accent;
      ctx.fillStyle = "rgba(9, 13, 9, 0.72)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-26, -42, 52, 84, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(244, 247, 238, 0.78)";
      ctx.font = "10px ui-sans-serif, system-ui";
      ctx.textAlign = "center";
      ctx.fillText(label, 0, 58);
      ctx.restore();
    }

    function frame(time: number) {
      const t = reducedMotion ? 1 : time / 1000;
      const pointer = pointerRef.current;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#060806";
      ctx.fillRect(0, 0, width, height);

      const px = pointer.x * 16;
      const py = pointer.y * 12;
      const mapped = nodes.map((node) => {
        const x = ((node.x / 1000) * width + Math.sin(t * 0.26 + node.phase) * 18 + px + width) % width;
        const y = ((node.y / 700) * height + Math.cos(t * 0.22 + node.phase) * 14 + py + height) % height;
        return { ...node, x, y };
      });

      ctx.strokeStyle = "rgba(174, 184, 168, 0.13)";
      ctx.lineWidth = 1;
      for (let i = 0; i < mapped.length; i += 1) {
        for (let j = i + 1; j < mapped.length; j += 1) {
          const dx = mapped[i].x - mapped[j].x;
          const dy = mapped[i].y - mapped[j].y;
          const distance = Math.hypot(dx, dy);
          if (distance < 190) {
            ctx.globalAlpha = Math.max(0, 1 - distance / 190) * 0.75;
            ctx.beginPath();
            ctx.moveTo(mapped[i].x, mapped[i].y);
            ctx.lineTo(mapped[j].x, mapped[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      mapped.forEach((node, index) => {
        const isDevice = node.role === "device";
        const isChain = node.role === "chain";
        ctx.fillStyle = isDevice ? "#b8f35a" : isChain ? "#f6b84a" : "#37d6ca";
        ctx.globalAlpha = isDevice || isChain ? 0.92 : 0.58;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + Math.sin(t * 1.6 + index) * 0.35, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      const railY = height * 0.68 + Math.sin(t * 0.4) * 14;
      ctx.strokeStyle = "rgba(184, 243, 90, 0.34)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(width * 0.08, railY);
      ctx.bezierCurveTo(width * 0.32, railY - 90, width * 0.62, railY + 70, width * 0.92, railY - 30);
      ctx.stroke();

      for (let index = 0; index < 7; index += 1) {
        const progress = reducedMotion ? index / 7 : (t * 0.08 + index / 7) % 1;
        const x = width * (0.08 + progress * 0.84);
        const y = railY - Math.sin(progress * Math.PI * 2) * 58;
        ctx.fillStyle = index % 2 === 0 ? "#ff6f59" : "#b8f35a";
        ctx.globalAlpha = 0.9;
        ctx.fillRect(x - 5, y - 5, 10, 10);
      }
      ctx.globalAlpha = 1;

      drawDevice(width * 0.72, height * 0.34, "sender", "rgba(55, 214, 202, 0.88)");
      drawDevice(width * 0.84, height * 0.5, "merchant", "rgba(246, 184, 74, 0.9)");

      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(frame);
      }
    }

    resize();
    frame(0);
    if (!reducedMotion) {
      animationFrame = requestAnimationFrame(frame);
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      reducedMotion = media.matches;
      cancelAnimationFrame(animationFrame);
      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(frame);
      } else {
        frame(0);
      }
    };
    window.addEventListener("resize", resize);
    media.addEventListener("change", updateMotion);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        };
      }}
    />
  );
}
