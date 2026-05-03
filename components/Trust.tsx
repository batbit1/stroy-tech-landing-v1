"use client";

import { motion } from "framer-motion";
import TiltCard from "@/components/TiltCard";
import site from "@/data/site";

type Advantage = { title: string; text: string };

const viewportCard = { once: true as const, amount: 0.2 as const };

const trustBackgrounds = [
  "/images/cards/trust/trust-1.png",
  "/images/cards/trust/trust-2.png",
  "/images/cards/trust/trust-3.png",
];

/** Шахматное распределение: 1→0, 2→1, 3→2, 4→1, 5→2, 6→0 */
const CARD_BG_IDX = [0, 1, 2, 1, 2, 0] as const;

function TrustPremiumCard({
  item,
  index,
}: {
  item: Advantage;
  index: number;
}) {
  const picked = CARD_BG_IDX[index % CARD_BG_IDX.length];
  const bg = trustBackgrounds[picked];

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
      <div className="h-full transition-transform duration-300 hover:-translate-y-2">
        <TiltCard
          group
          className="
            relative flex h-full cursor-default flex-col overflow-hidden rounded-2xl
            border border-white/10 bg-[#13151a] p-8
            hover:border-white/20 hover:shadow-[0_24px_80px_rgba(0,0,0,0.45)]
            transition-[box-shadow,border-color] duration-300
          "
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.28] transition duration-500 group-hover:scale-105 group-hover:opacity-[0.4]"
            style={{ backgroundImage: `url(${bg})` }}
          />

          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-[#13151a]/80 via-[#13151a]/60 to-black/70" />

          <div className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(81,184,7,0.18),transparent_55%)]" />

          <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#51b807]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="origin-center shrink-0 text-[#51b807] transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  d="M12 3L4 7v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V7l-8-4z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="pr-1 text-[1.07rem] font-bold leading-snug text-white sm:text-[1.12rem]">
              {item.title}
            </h3>

            <p className="mt-auto min-h-[2.75rem] text-[0.875rem] leading-relaxed text-white/40 line-clamp-2">
              {item.text}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-[11] h-[2px] w-0 bg-[#51b807] transition-all duration-300 group-hover:w-full"
          />
        </TiltCard>
      </div>
    </motion.li>
  );
}

export default function Trust() {
  return (
    <section id="why" className="bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportCard}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#51b807]">
            Почему мы
          </span>
          <h2 className="mb-5 font-black tracking-tight text-white text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight">
            Почему выбирают СТРОЙ&nbsp;ТЕХНОЛОГИЮ
          </h2>
          <p className="text-[1rem] leading-relaxed text-white/45">
            Строим дома, коммерческие и промышленные объекты в Оренбурге и
            Оренбургской области — там, где важны сроки, фиксированная смета,
            контроль качества и ответственность подрядчика.
          </p>
        </motion.div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.advantages.map((item: Advantage, index: number) => (
            <TrustPremiumCard key={item.title} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
