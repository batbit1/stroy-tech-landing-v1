"use client";

import { motion } from "framer-motion";
import site from "@/data/site";

type Doc = { title: string; text: string };

const viewportCard = { once: true as const, amount: 0.2 as const };

export default function Documents() {
  return (
    <section className="bg-[#101114] py-14 sm:py-20">
      <div className="max-w-[1280px] mx-auto px-6">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 lg:items-start">

          {/* ── Левая колонка ── */}
          <motion.div
            className="lg:w-[36%] flex-shrink-0 lg:sticky lg:top-28"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportCard}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="block text-[#51b807] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
              Документы
            </span>
            <h2 className="text-white font-black text-[clamp(1.5rem,2.8vw,2.25rem)] leading-tight tracking-tight mb-5">
              Документы и подтверждения
            </h2>
            <p className="text-white/45 text-[0.9rem] leading-relaxed">
              Работаем официально: лицензия СРО, аккредитации, договор
              с фиксированной сметой и полный пакет исполнительной документации
              по завершении строительства.
            </p>
          </motion.div>

          {/* ── Правая колонка ── */}
          <div className="flex-1 flex flex-col gap-5">

            {/* Сетка карточек */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {site.documents.map((doc: Doc, index: number) => (
                <motion.li
                  key={doc.title}
                  className="group flex flex-col gap-3 p-6 rounded-xl
                             bg-[#13151a] border border-white/[0.07]
                             hover:border-white/20 hover:bg-[#151820]
                             transition-all duration-300"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportCard}
                  transition={{
                    duration: 0.55,
                    ease: "easeOut",
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.3, ease: "easeOut" },
                  }}
                >
                  {/* Маркер + номер */}
                  <div className="flex items-center gap-2.5">
                    <svg
                      width="16" height="16" viewBox="0 0 16 16" fill="none"
                      aria-hidden="true"
                      className="flex-shrink-0 text-[#51b807] opacity-80 group-hover:opacity-100 transition-opacity"
                    >
                      <rect x="2" y="1" width="9" height="12" rx="1"
                        stroke="currentColor" strokeWidth="1.2" />
                      <path d="M5 5h5M5 7.5h5M5 10h3"
                        stroke="currentColor" strokeWidth="1.2"
                        strokeLinecap="round" />
                      <path d="M9 1v3.5h4" stroke="currentColor"
                        strokeWidth="1.2" strokeLinejoin="round" />
                    </svg>
                    <span className="text-[#51b807] text-[10px] font-black tracking-[0.2em]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Название */}
                  <h3 className="text-white font-bold text-[0.9rem] leading-snug">
                    {doc.title}
                  </h3>

                  {/* Описание */}
                  <p className="text-white/38 text-[0.8rem] leading-relaxed mt-auto">
                    {doc.text}
                  </p>
                </motion.li>
              ))}
            </ul>

            {/* Сноска */}
            <p
              className="flex items-start gap-2.5 text-white/25 text-[0.8rem] leading-relaxed
                         pt-5 border-t border-white/[0.06]"
            >
              <svg
                width="14" height="14" viewBox="0 0 14 14" fill="none"
                aria-hidden="true"
                className="flex-shrink-0 mt-[1px] text-white/20"
              >
                <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M7 6.5v3.5" stroke="currentColor" strokeWidth="1.4"
                  strokeLinecap="round" />
                <circle cx="7" cy="4.5" r="0.7" fill="currentColor" />
              </svg>
              Документы предоставляются по запросу при обсуждении проекта.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
