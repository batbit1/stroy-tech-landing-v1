"use client";

import { useCallback, useEffect, useRef } from "react";

type TiltCardProps = {
  className?: string;
  /** Включить Tailwind `group` на внутренней «карточке» (слой с overflow) */
  group?: boolean;
  children: React.ReactNode;
};

const MAX_TILT = 5;
const HOVER_LIFT_PX = 6;

function tiltAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(pointer: fine)").matches) return false;
  if (!window.matchMedia("(min-width: 1024px)").matches) return false;
  return true;
}

export default function TiltCard({ className = "", group = false, children }: TiltCardProps) {
  const tiltLayerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const allowRef = useRef(false);

  const reset = useCallback(() => {
    const s = tiltLayerRef.current;
    const g = glareRef.current;
    if (s) {
      s.style.transform = allowRef.current
        ? "rotateX(0deg) rotateY(0deg) translateY(0px) translateZ(0)"
        : "none";
    }
    if (g) {
      g.style.opacity = "0";
      g.style.background =
        "radial-gradient(circle 180px at 50% 50%, rgba(81, 184, 7, 0.12), transparent 58%)";
    }
  }, []);

  const bindMedia = useCallback(() => {
    allowRef.current = tiltAllowed();
    reset();
  }, [reset]);

  useEffect(() => {
    bindMedia();
    const m1 = window.matchMedia("(pointer: fine)");
    const mPref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const m2 = window.matchMedia("(min-width: 1024px)");
    const onChange = () => bindMedia();
    m1.addEventListener("change", onChange);
    mPref.addEventListener("change", onChange);
    m2.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      m1.removeEventListener("change", onChange);
      mPref.removeEventListener("change", onChange);
      m2.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [bindMedia]);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const s = tiltLayerRef.current;
    const gl = glareRef.current;
    if (!s || !allowRef.current) return;

    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 2 - 1;
    const py = ((e.clientY - r.top) / r.height) * 2 - 1;

    const rx = -py * MAX_TILT;
    const ry = px * MAX_TILT;

    s.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(${-HOVER_LIFT_PX}px) translateZ(0)`;

    if (gl) {
      const lx = ((e.clientX - r.left) / r.width) * 100;
      const ly = ((e.clientY - r.top) / r.height) * 100;
      gl.style.opacity = "1";
      gl.style.background = `radial-gradient(circle 200px at ${lx}% ${ly}%, rgba(81, 184, 7, 0.12), transparent 58%)`;
    }
  }, []);

  const onLeave = useCallback(() => {
    reset();
  }, [reset]);

  return (
    <div className="relative h-full min-h-0 min-w-0" style={{ perspective: "1200px" }}>
      <div
        ref={tiltLayerRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="h-full min-h-[1px] min-w-0 [transform-style:preserve-3d] [backface-visibility:hidden] transform-gpu transition-[transform] duration-150 ease-out will-change-transform"
      >
        <div
          className={[
            "relative isolate h-full min-h-[1px] min-w-0 overflow-hidden [transform:translateZ(0)]",
            group ? "group" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}

          <div
            ref={glareRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] opacity-0 transition-opacity duration-200"
            style={{
              background:
                "radial-gradient(circle 200px at 50% 50%, rgba(81, 184, 7, 0.12), transparent 58%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
