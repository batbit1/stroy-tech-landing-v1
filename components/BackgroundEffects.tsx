"use client";

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Дышащий градиент */}
      <div className="absolute inset-0 bg-gradient-animated" />

      {/* Красное свечение */}
      <div className="absolute top-[20%] left-[15%] w-[500px] h-[500px] bg-[#51b807]/20 blur-[140px] animate-floatSlow" />

      {/* Темное свечение */}
      <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-black/40 blur-[160px] animate-floatSlowReverse" />

      {/* Blueprint сетка */}
      <div className="absolute inset-0 opacity-[0.04] grid-bg" />
    </div>
  );
}
