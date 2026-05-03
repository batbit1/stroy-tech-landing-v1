"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import site from "@/data/site";

type NavItem = { label: string; href: string };

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function close() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 flex min-h-[92px] w-full flex-col overflow-visible border-b border-white/10 bg-[#101114] sm:min-h-[104px] md:min-h-[116px] lg:min-h-[120px]">

      {/* ── Основная строка ── */}
      <div className="mx-auto flex h-full min-h-[inherit] w-full max-w-[1280px] flex-1 shrink-0 items-center justify-between gap-2 overflow-visible px-4 py-3 sm:gap-3 sm:px-6 md:gap-4 lg:px-8">

        {/* Логотип */}
        <motion.a
          href="/"
          className="group flex shrink-0 items-center overflow-visible"
          aria-label="СТРОЙ ТЕХНОЛОГИЯ — на главную"
          onClick={close}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Image
            src="/images/logo.png"
            alt="СТРОЙ ТЕХНОЛОГИЯ"
            width={420}
            height={140}
            priority
            className="h-16 sm:h-20 md:h-24 lg:h-[100px] xl:h-[112px] w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(81,184,7,0.28)]"
          />
        </motion.a>

        {/* Десктопное меню */}
        <nav
          className="hidden lg:flex flex-1 items-center justify-center gap-7 xl:gap-9"
          aria-label="Основное меню"
        >
          {site.navigation.map((item: NavItem) => (
            <a
              key={item.href}
              href={item.href}
              className="
                relative text-sm font-medium text-white/75 hover:text-white
                transition-colors duration-200 whitespace-nowrap
                after:absolute after:left-0 after:-bottom-2
                after:h-[2px] after:w-full
                after:origin-left after:scale-x-0 after:bg-[#51b807]
                after:transition-transform after:duration-300
                hover:after:scale-x-100
              "
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Правый блок */}
        <div className="flex items-center gap-3 flex-shrink-0">

          {/* Телефон — виден с xl */}
          <a
            href={`tel:${site.phone.replace(/\D/g, "")}`}
            className="hidden xl:block text-[13px] font-medium text-white/55 hover:text-white transition-colors duration-200 whitespace-nowrap"
          >
            {site.phone}
          </a>

          {/* Кнопка CTA */}
          <a
            href="#contacts"
            onClick={close}
            className="
              inline-flex items-center justify-center shrink-0
              h-10 px-4 text-sm font-semibold text-white whitespace-nowrap
              lg:h-11 lg:px-6 lg:text-[13px]
              rounded-xl border border-white/20
              hover:bg-[#E60000] hover:border-[#E60000]
              hover:shadow-[0_0_24px_rgba(230,0,0,0.30)]
              active:scale-[0.97]
              transition-all duration-200
            "
          >
            Заказать звонок
          </a>

          {/* Бургер — только mobile/tablet */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-colors duration-200 flex-shrink-0"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              /* Крест */
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            ) : (
              /* Бургер */
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            )}
          </button>

        </div>
      </div>

      {/* ── Мобильное меню ── */}
      <div
        className={`
          lg:hidden absolute left-0 top-full w-full
          bg-[#101114] border-b border-white/10
          overflow-hidden
          transition-all duration-300 ease-in-out
          ${isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}
        `}
        aria-hidden={!isOpen}
      >
        <nav
          className="flex flex-col px-6 py-6 gap-1"
          aria-label="Мобильное меню"
        >
          {site.navigation.map((item: NavItem) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              className="
                text-white/80 text-[17px] font-medium
                py-3 border-b border-white/[0.06] last:border-0
                hover:text-[#51b807]
                transition-colors duration-200
              "
            >
              {item.label}
            </a>
          ))}

          {/* Телефон в мобильном меню */}
          <a
            href={`tel:${site.phone.replace(/\D/g, "")}`}
            onClick={close}
            className="mt-4 text-white/45 text-[14px] font-medium hover:text-white transition-colors duration-200"
          >
            {site.phone}
          </a>
        </nav>
      </div>

    </header>
  );
}
