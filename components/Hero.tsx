"use client";

import { motion } from "framer-motion";

const LINE_EASE = "easeOut" as const;

const advantages = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L4 6v6c0 4.5 3.5 8.7 8 9.9 4.5-1.2 8-5.4 8-9.9V6L12 2z" stroke="#51b807" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" stroke="#51b807" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Гарантия качества",
    text: "Материалы, технологии и контроль работ",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#51b807" strokeWidth="1.5"/>
        <path d="M12 7v5l3 3" stroke="#51b807" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Соблюдение сроков",
    text: "Этапы фиксируются и ведутся по графику",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L5 13h7l-1 9 8-11h-7l1-9z" stroke="#51b807" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Экономия времени",
    text: "Управляем строительством под ключ",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2" stroke="#51b807" strokeWidth="1.5"/>
        <path d="M9 7h6M9 11h6M9 15h4" stroke="#51b807" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Договор и смета",
    text: "Прозрачные условия до старта проекта",
  },
];

function panelBorder(i: number): string {
  if (i === 0) return "";
  if (i === 1) return "border-t border-white/10 sm:border-t-0 sm:border-l";
  if (i === 2) return "border-t border-white/10 lg:border-t-0 lg:border-l";
  if (i === 3) return "border-t border-white/10 sm:border-l lg:border-t-0";
  return "";
}

export default function Hero() {
  /** Время после стартового delay=1 когда панель закончила движение (duration 0.6) */
  const panelRevealEnd = 1 + 0.6;

  return (
    <section className="bg-[#101114] pt-[72px] px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 lg:pb-10">
      <div className="max-w-[1280px] mx-auto">

        {/* Hero card */}
        <div className="hero-card relative rounded-[28px] overflow-hidden lg:min-h-[800px]">

          {/* Background image — z-0 */}
          <img
            src="/images/hero.jpg"
            alt="СТРОЙ ТЕХНОЛОГИЯ — строительство под ключ"
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ zIndex: 0 }}
          />

          {/* Overlay 1: base dim — z-10 */}
          <div
            className="absolute inset-0"
            style={{ zIndex: 10, background: "rgba(0,0,0,0.45)" }}
            aria-hidden="true"
          />

          {/* Overlay 2: directional gradient — z-10 */}
          <div
            className="absolute inset-0"
            style={{
              zIndex: 10,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.15) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Content wrapper: flex column fills card height — z-20 */}
          <div
            className="relative flex flex-col lg:min-h-[800px]"
            style={{ zIndex: 20 }}
          >

            {/* ── Top content: grows to push panel down ── */}
            <div className="flex-1 px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 lg:pb-14">
              <div className="max-w-[850px]">

                {/* Heading */}
                <h1
                  className="text-white font-semibold leading-[0.96] tracking-[-0.04em]
                             text-[38px] sm:text-[52px] lg:text-[68px]"
                >
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: LINE_EASE, delay: 0 }}
                  >
                    Надёжное строительство
                  </motion.span>
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: LINE_EASE, delay: 0.15 }}
                  >
                    домов и объектов
                  </motion.span>
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: LINE_EASE, delay: 0.3 }}
                  >
                    под ключ
                  </motion.span>
                </h1>

                {/* Location badge */}
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#51b807] flex-shrink-0" />
                  <span className="text-[13px] font-medium text-white/65 tracking-wide">
                    Оренбург и область
                  </span>
                </div>

                {/* Subheading */}
                <motion.p
                  className="mt-6 text-white/70 leading-relaxed
                             text-base sm:text-lg max-w-[620px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: LINE_EASE, delay: 0.4 }}
                >
                  Работаем официально: проект, смета, строительство, инженерия и сдача объекта с контролем сроков и качества.
                </motion.p>

                {/* CTA buttons */}
                <div className="mt-9 flex flex-col sm:flex-row gap-4">
                  <motion.a
                    href="#contacts"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: LINE_EASE, delay: 0.7 }}
                    whileHover={{
                      scale: 1.05,
                      transition: { duration: 0.2, ease: LINE_EASE },
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="
                      inline-flex items-center justify-center
                      bg-[#E60000] text-white font-bold text-[15px]
                      rounded-xl h-14 px-8
                      w-full sm:w-auto
                      hover:bg-[#cc0000] hover:shadow-[0_0_28px_rgba(230,0,0,0.40)]
                      transition-colors duration-200
                    "
                  >
                    Запросить расчет стоимости
                  </motion.a>

                  <motion.a
                    href="#projects"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: LINE_EASE, delay: 0.8 }}
                    whileHover={{
                      scale: 1.05,
                      transition: { duration: 0.2, ease: LINE_EASE },
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="
                      inline-flex items-center justify-center gap-2
                      text-[15px] font-semibold text-white/65
                      rounded-xl h-14 px-8
                      w-full sm:w-auto
                      border border-white/15
                      hover:border-white/30 hover:text-white
                      transition-colors duration-200
                    "
                  >
                    Смотреть проекты
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.a>
                </div>

              </div>
            </div>

            {/* ── Benefits panel ── */}
            <motion.div
              className="border-t border-white/10 backdrop-blur-xl"
              style={{ background: "rgba(11,13,17,0.75)" }}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LINE_EASE, delay: 1 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {advantages.map((item, i) => (
                  <motion.div
                    key={i}
                    className={`flex flex-col gap-3 p-6 lg:p-8 ${panelBorder(i)}`}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      ease: LINE_EASE,
                      delay: panelRevealEnd + i * 0.1,
                    }}
                  >
                    {item.icon}
                    <p className="text-white font-semibold text-[14px] lg:text-[15px] leading-snug mt-1">
                      {item.title}
                    </p>
                    <p className="text-white/55 text-[13px] leading-[1.6]">
                      {item.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
