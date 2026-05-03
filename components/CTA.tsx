"use client";

import { FormEvent } from "react";
import site from "@/data/site";

const highlights = [
  "Работаем в Оренбурге и Оренбургской области",
  "Дома, коммерческие и промышленные объекты под ключ",
  "Фиксируем стоимость и этапы в договоре",
  "Более 50 реализованных объектов с полным пакетом документов",
];

function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  alert("Спасибо! Мы свяжемся с вами в ближайшее время.");
  (e.target as HTMLFormElement).reset();
}

export default function CTA() {
  return (
    <section className="bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Большая карточка */}
        <div
          className="rounded-[28px] overflow-hidden border border-white/[0.07]"
          style={{
            background:
              "linear-gradient(135deg, #16181d 0%, #0e1016 50%, #131210 100%)",
          }}
        >
          {/* Декоративное свечение */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 60% at 15% 50%, rgba(81,184,7,0.07) 0%, transparent 65%)",
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-0">

            {/* ── Левая колонка ── */}
            <div className="flex flex-col justify-between gap-10 p-10 sm:p-14 lg:border-r lg:border-white/[0.07]">
              <div>
                <span className="block text-[#51b807] text-[11px] font-bold tracking-[0.25em] uppercase mb-5">
                  Связаться с нами
                </span>
                <h2 className="text-white font-black text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-tight mb-5">
                  Рассчитать стоимость строительства?
                </h2>
                <p className="text-white/45 text-[0.95rem] leading-relaxed mb-10 max-w-sm">
                  Работаем с частными домами, коммерческими и промышленными
                  объектами в Оренбурге и Оренбургской области. Подскажем
                  оптимальный формат работ, материалы и этапы запуска.
                </p>

                {/* Список */}
                <ul className="flex flex-col gap-3">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-[5px] flex-shrink-0 w-[5px] h-[5px] rounded-full bg-[#51b807]" />
                      <span className="text-white/50 text-[0.85rem] leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Телефон */}
              <div className="pt-8 border-t border-white/[0.07]">
                <p className="text-white/25 text-[11px] tracking-widest uppercase mb-2">
                  Или позвоните сами
                </p>
                <a
                  href={`tel:${site.phone.replace(/\D/g, "")}`}
                  className="text-white font-black text-[1.4rem] tracking-tight hover:text-white/70 transition-colors"
                >
                  {site.phone}
                </a>
              </div>
            </div>

            {/* ── Правая колонка: форма ── */}
            <div className="flex flex-col justify-center p-10 sm:p-14">
              <h3 className="text-white font-bold text-[1.1rem] mb-2">
                Оставьте контакты
              </h3>
              <p className="text-white/35 text-[0.85rem] mb-8 leading-relaxed">
                Уточним задачу, тип объекта, участок, сроки и подготовим предварительный расчет.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>

                {/* Имя */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/35 text-[11px] tracking-widest uppercase">
                    Имя
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Как вас зовут?"
                    required
                    className="
                      w-full bg-[#0e1014] text-white text-[0.9rem]
                      placeholder:text-white/20
                      border border-white/[0.08]
                      rounded-lg px-4 py-3.5
                      outline-none
                      focus:border-[#51b807]/70
                      transition-colors duration-200
                    "
                  />
                </div>

                {/* Телефон */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/35 text-[11px] tracking-widest uppercase">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+7 (___) ___-__-__"
                    required
                    className="
                      w-full bg-[#0e1014] text-white text-[0.9rem]
                      placeholder:text-white/20
                      border border-white/[0.08]
                      rounded-lg px-4 py-3.5
                      outline-none
                      focus:border-[#51b807]/70
                      transition-colors duration-200
                    "
                  />
                </div>

                {/* Комментарий */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/35 text-[11px] tracking-widest uppercase">
                    Комментарий к проекту
                  </label>
                  <textarea
                    name="comment"
                    placeholder="Кратко опишите объект или задачу"
                    rows={4}
                    className="
                      w-full bg-[#0e1014] text-white text-[0.9rem]
                      placeholder:text-white/20
                      border border-white/[0.08]
                      rounded-lg px-4 py-3.5
                      outline-none resize-none
                      focus:border-[#51b807]/70
                      transition-colors duration-200
                    "
                  />
                </div>

                {/* Кнопка */}
                <button
                  type="submit"
                  className="
                    mt-1 w-full bg-[#E60000] hover:bg-[#c40000]
                    hover:shadow-[0_0_28px_rgba(230,0,0,0.30)]
                    text-white font-bold text-[14px]
                    py-4 rounded-lg
                    active:scale-[0.99] transition-all duration-200
                  "
                >
                  {site.cta}
                </button>

                {/* Политика */}
                <p className="text-white/20 text-[11px] text-center leading-relaxed mt-1">
                  Нажимая на кнопку, вы соглашаетесь с{" "}
                  <a
                    href="/policy"
                    className="underline underline-offset-2 hover:text-white/40 transition-colors"
                  >
                    политикой обработки персональных данных
                  </a>
                  .
                </p>

              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
