"use client";

import { motion } from "framer-motion";
import TiltCard from "@/components/TiltCard";
import site from "@/data/site";

type Service = { title: string; text: string };

const viewportCard = { once: true as const, amount: 0.2 as const };

const serviceBackgrounds = [
  "/images/cards/trust/trust-1.png",
  "/images/cards/trust/trust-2.png",
  "/images/cards/trust/trust-3.png",
  "/images/cards/trust/trust-4.png",
  "/images/cards/trust/trust-5.png",
  "/images/cards/trust/trust-6.png",
];

const servicePattern = [0, 1, 2, 3, 4, 5, 0];

function ServicePremiumCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const bg = serviceBackgrounds[servicePattern[index]!];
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
          relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl p-10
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

        <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-6">
          <span className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#51b807]">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#51b807] transition-transform duration-300 group-hover:scale-110"
            >
              <path
                d="M6 21V8l7-5 7 5v13H6z"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path
                d="M9 21v-7h6v7"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
            </svg>
            {String(index + 1).padStart(2, "0")}
          </span>

          <h3 className="pr-1 font-black tracking-tight text-[1.42rem] leading-snug text-white sm:text-[1.48rem]">
            {service.title}
          </h3>

          <span className="block h-[1px] w-10 bg-white/10 transition-colors duration-300 group-hover:bg-[#51b807]/40" />

          <p className="min-h-[2.75rem] flex-1 text-[0.9rem] leading-relaxed text-white/45 line-clamp-2">
            {service.text}
          </p>

          <span className="mt-2 inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-white/30 transition-colors duration-300 group-hover:text-white/70">
            Подробнее
            <svg
              width="28"
              height="28"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="translate-x-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110"
            >
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-[2px] w-0 bg-[#51b807] transition-all duration-300 group-hover:w-full"
        />
      </TiltCard>
    </motion.li>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportCard}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#51b807]">
            Услуги
          </span>
          <h2 className="mb-5 font-black tracking-tight text-white text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight">
            Строительство и реконструкция под ключ
          </h2>
          <p className="text-[1rem] leading-relaxed text-white/45">
            Частные дома, коммерческие и промышленные объекты в Оренбурге и
            Оренбургской области. Берём на себя полный цикл: от расчёта стоимости
            и проекта до сдачи объекта с документами.
          </p>
        </motion.div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {site.services.map((service: Service, index: number) => (
            <ServicePremiumCard key={service.title} service={service} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
