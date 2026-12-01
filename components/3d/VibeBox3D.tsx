"use client";

import React, { useState, useRef, useEffect } from "react";

interface VibeBox3DProps {
  size?: "lg" | "md" | "sm";
  interactive?: boolean;
  className?: string;
}

export default function VibeBox3D({
  size = "lg",
  interactive = true,
  className = "",
}: VibeBox3DProps) {
  // Initial isometric heroic angle matching user reference
  const initialX = -22;
  const initialY = 40;

  const [rotX, setRotX] = useState(initialX);
  const [rotY, setRotY] = useState(initialY);
  const [isDragging, setIsDragging] = useState(false);

  const lastPointer = useRef<{ x: number; y: number } | null>(null);
  const velocity = useRef<{ vx: number; vy: number }>({ vx: 0, vy: 0 });
  const animFrameId = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Box dimensions
  const scale = size === "lg" ? 1.05 : size === "md" ? 0.78 : 0.55;
  const L = 380; // Length (X)
  const D = 270; // Depth (Z)
  const H = 76;  // Height (Y)

  // 4K Ultra-HD Face textures
  const faces = {
    top: "/3d-elements/vibe-box-faces/top.png?v=20261118_v2",
    bottom: "/3d-elements/vibe-box-faces/bottom.png?v=20261118_v2",
    front: "/3d-elements/vibe-box-faces/front.png?v=20261118_v2", // Long front side (Good Food, Great Vibes)
    back: "/3d-elements/vibe-box-faces/back.png?v=20261118_v2",   // Long back side (Don't Let The Vibe End)
    left: "/3d-elements/vibe-box-faces/left.png?v=20261118_v2",   // Short left side (Unbox Delight)
    right: "/3d-elements/vibe-box-faces/right.png?v=20261118_v2", // Short right side (Unbox Delight)
  };

  // Inertia momentum loop: only runs after dragging release to smoothly settle, NO auto-rotation
  useEffect(() => {
    const loop = () => {
      if (!isDragging && (Math.abs(velocity.current.vx) > 0.02 || Math.abs(velocity.current.vy) > 0.02)) {
        setRotX((prev) => {
          const next = prev + velocity.current.vx * 0.75;
          return Math.max(-75, Math.min(75, next));
        });
        setRotY((prev) => (prev + velocity.current.vy * 0.75) % 360);

        velocity.current.vx *= 0.88;
        velocity.current.vy *= 0.88;
      }

      animFrameId.current = requestAnimationFrame(loop);
    };

    animFrameId.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isDragging]);

  // Pointer Drag Handlers (Mouse drag & Touch swipe)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!interactive) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setIsDragging(true);
    lastPointer.current = { x: e.clientX, y: e.clientY };
    velocity.current = { vx: 0, vy: 0 };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !lastPointer.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };

    const sensitivity = 0.5;
    const vX = -dy * sensitivity;
    const vY = dx * sensitivity;

    velocity.current = { vx: vX, vy: vY };

    setRotX((prev) => Math.max(-75, Math.min(75, prev + vX)));
    setRotY((prev) => (prev + vY) % 360);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setIsDragging(false);
    lastPointer.current = null;
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* 3D Viewport Scene - Drag to Rotate in 360 Degrees */}
      <div
        className="relative w-full max-w-[560px] h-[340px] sm:h-[420px] md:h-[480px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none [--vibe-box-scale:0.72] sm:[--vibe-box-scale:0.9] md:[--vibe-box-scale:1.08] lg:[--vibe-box-scale:1.15]"
        style={{ perspective: 1200 }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Box 3D Anchor */}
        <div
          className="relative transition-transform ease-out will-change-transform"
          style={{
            width: 0,
            height: 0,
            transformStyle: "preserve-3d",
            transform: `scale(var(--vibe-box-scale, ${scale})) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          }}
        >
          {/* Studio Floor Soft Occlusion Shadow */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 480,
              height: 360,
              left: -240,
              top: -180,
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 45%, transparent 70%)",
              transform: `rotateX(90deg) translateZ(-${H / 2 + 50}px)`,
              filter: "blur(16px)",
            }}
          />

          {/* 1. TOP FACE (380 x 270) at Y = -H/2 */}
          <div
            className="face face-top absolute bg-no-repeat bg-cover"
            style={{
              width: L,
              height: D,
              left: -L / 2,
              top: -D / 2,
              transform: `rotateX(90deg) translateZ(${H / 2}px)`,
              backgroundImage: `url('${faces.top}')`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              imageRendering: "-webkit-optimize-contrast",
              boxShadow: "inset 0 0 2px rgba(0,0,0,0.4)",
            }}
          />

          {/* 2. BOTTOM FACE (380 x 270) at Y = +H/2 */}
          <div
            className="face face-bottom absolute bg-no-repeat bg-cover"
            style={{
              width: L,
              height: D,
              left: -L / 2,
              top: -D / 2,
              transform: `rotateX(-90deg) translateZ(${H / 2}px)`,
              backgroundImage: `url('${faces.bottom}')`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              imageRendering: "-webkit-optimize-contrast",
              boxShadow: "inset 0 0 2px rgba(0,0,0,0.6)",
            }}
          />

          {/* 3. FRONT LONG FACE (380 x 76) at Z = +D/2 */}
          <div
            className="face face-front absolute bg-no-repeat bg-cover"
            style={{
              width: L,
              height: H,
              left: -L / 2,
              top: -H / 2,
              transform: `translateZ(${D / 2}px)`,
              backgroundImage: `url('${faces.front}')`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              imageRendering: "-webkit-optimize-contrast",
              boxShadow: "inset 0 0 1px rgba(0,0,0,0.5)",
            }}
          />

          {/* 4. BACK LONG FACE (380 x 76) at Z = -D/2 */}
          <div
            className="face face-back absolute bg-no-repeat bg-cover"
            style={{
              width: L,
              height: H,
              left: -L / 2,
              top: -H / 2,
              transform: `rotateY(180deg) translateZ(${D / 2}px)`,
              backgroundImage: `url('${faces.back}')`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              imageRendering: "-webkit-optimize-contrast",
              boxShadow: "inset 0 0 1px rgba(0,0,0,0.5)",
            }}
          />

          {/* 5. LEFT SHORT FACE (270 x 76) at X = -L/2 (UNBOX DELIGHT!) */}
          <div
            className="face face-left absolute bg-no-repeat bg-cover"
            style={{
              width: D,
              height: H,
              left: -D / 2,
              top: -H / 2,
              transform: `rotateY(-90deg) translateZ(${L / 2}px)`,
              backgroundImage: `url('${faces.left}')`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              imageRendering: "-webkit-optimize-contrast",
              boxShadow: "inset 0 0 1px rgba(0,0,0,0.5)",
            }}
          />

          {/* 6. RIGHT SHORT FACE (270 x 76) at X = +L/2 */}
          <div
            className="face face-right absolute bg-no-repeat bg-cover"
            style={{
              width: D,
              height: H,
              left: -D / 2,
              top: -H / 2,
              transform: `rotateY(90deg) translateZ(${L / 2}px)`,
              backgroundImage: `url('${faces.right}')`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              imageRendering: "-webkit-optimize-contrast",
              boxShadow: "inset 0 0 1px rgba(0,0,0,0.5)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
