"use client";

import { motion } from "framer-motion";
import TiltCard from "@/components/TiltCard";
import site from "@/data/site";

type Guarantee = { title: string; text: string };

const viewportCard = { once: true as const, amount: 0.2 as const };

const serviceBackgrounds = [
  "/images/cards/trust/trust-1.png",
  "/images/cards/trust/trust-2.png",
  "/images/cards/trust/trust-3.png",
  "/images/cards/trust/trust-4.png",
  "/images/cards/trust/trust-5.png",
  "/images/cards/trust/trust-6.png",
];

const guaranteeBackgrounds = serviceBackgrounds;

const guaranteePattern = [0, 1, 2, 3, 4, 5];

function GuaranteePremiumCard({
  item,
  index,
}: {
  item: Guarantee;
  index: number;
}) {
  const bg = guaranteeBackgrounds[guaranteePattern[index]!];
  return (
    <motion.li
      className="h-full"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportCard}
      transition={{
        duration: 0.55,
        ease: "easeOut",
        delay: index * 0.08,
      }}
    >
      <TiltCard
        group
        className="
          relative flex h-full cursor-default flex-col gap-3 overflow-hidden rounded-2xl p-7
          border border-white/10 bg-[#13151a]
          transition-all duration-300
          hover:-translate-y-2 hover:border-white/20
          hover:shadow-[0_24px_80px_rgba(0,0,0,0.45)]
        "
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.28] transition duration-500 group-hover:scale-105 group-hover:opacity-[0.4]"
          style={{ backgroundImage: `url(${bg})` }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#13151a]/80 via-[#13151a]/60 to-black/70"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(81,184,7,0.18),transparent_55%)]"
        />

        <div className="relative z-10 flex min-h-0 flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#51b807] transition-transform duration-300 group-hover:scale-110"
            >
              <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M8 12l3 3 6-7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[10px] font-black tracking-[0.2em] text-[#51b807]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="text-[1.02rem] font-bold leading-snug text-white sm:text-[1.07rem]">
            {item.title}
          </h3>

          <p className="min-h-[2.5rem] text-[0.825rem] leading-relaxed text-white/38 line-clamp-2">
            {item.text}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-[2px] w-0 bg-[#51b807] transition-all duration-300 group-hover:w-full"
        />
      </TiltCard>
    </motion.li>
  );
}

export default function Guarantees() {
  return (
    <section id="guarantees" className="bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-start lg:gap-20">
          <motion.div
            className="flex-shrink-0 lg:sticky lg:top-28 lg:w-[38%]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportCard}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#51b807]">
              Гарантии
            </span>
            <h2 className="mb-6 font-black tracking-tight text-white text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight">
              Гарантии и контроль&nbsp;качества
            </h2>
            <p className="mb-10 text-[0.95rem] leading-relaxed text-white/45">
              Фиксируем договор, смету и этапы до начала строительства.
              Контролируем материалы и работы на каждом этапе — от закладки
              фундамента до сдачи объекта с документами.
            </p>

            <a
              href="#contacts"
              className="
                inline-flex items-center gap-3
                rounded-sm bg-[#E60000] px-7 py-4
                text-[13px] font-bold text-white
                transition-all duration-200
                hover:bg-[#c40000] hover:shadow-[0_0_28px_rgba(230,0,0,0.30)]
                active:scale-[0.98]
              "
            >
              Обсудить проект
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <div className="mt-16 hidden items-center gap-6 border-t border-white/[0.07] pt-8 lg:flex">
              <div className="text-center">
                <p className="font-black text-3xl text-white">10+</p>
                <p className="mt-1 text-[11px] tracking-wide text-white/35">лет опыта</p>
              </div>
              <div className="h-10 w-px bg-white/[0.08]" />
              <div className="text-center">
                <p className="font-black text-3xl text-white">50+</p>
                <p className="mt-1 text-[11px] tracking-wide text-white/35">проектов</p>
              </div>
              <div className="h-10 w-px bg-white/[0.08]" />
              <div className="text-center">
                <p className="font-black text-3xl text-[#51b807]">СРО</p>
                <p className="mt-1 text-[11px] tracking-wide text-white/35">лицензия</p>
              </div>
            </div>
          </motion.div>

          <div className="flex-1">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {site.guarantees.map((item: Guarantee, index: number) => (
                <GuaranteePremiumCard key={item.title} item={item} index={index} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
