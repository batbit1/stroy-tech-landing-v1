import site from "@/data/site";

const year = new Date().getFullYear();

export default function Contacts() {
  return (
    <>
      <section id="contacts" className="bg-[#101114] py-16 sm:py-24 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-6">

          {/* Шапка */}
          <div className="max-w-xl mb-14">
            <span className="block text-[#51b807] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
              Контакты
            </span>
            <h2 className="text-white font-black text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight tracking-tight mb-4">
              Контакты
            </h2>
            <p className="text-white/45 text-[0.95rem] leading-relaxed">
              Свяжитесь с нами удобным способом или приезжайте в офис для
              обсуждения проекта.
            </p>
          </div>

          {/* Основная композиция */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* ── Левая: контактная информация ── */}
            <div
              className="flex flex-col justify-between gap-10 p-10 rounded-2xl border border-white/[0.07]"
              style={{ background: "linear-gradient(135deg, #14161b 0%, #111318 100%)" }}
            >
              <div className="flex flex-col gap-8">

                {/* Телефон */}
                <div>
                  <p className="text-white/25 text-[11px] tracking-widest uppercase mb-3">
                    Телефон
                  </p>
                  <a
                    href={`tel:${site.phone.replace(/\D/g, "")}`}
                    className="text-white font-black text-[clamp(1.6rem,3vw,2.25rem)] tracking-tight
                               hover:text-white/70 transition-colors duration-200 leading-none block"
                  >
                    {site.phone}
                  </a>
                </div>

                {/* Разделитель */}
                <div className="h-px bg-white/[0.07]" />

                {/* Адрес */}
                <div>
                  <p className="text-white/25 text-[11px] tracking-widest uppercase mb-3">
                    Адрес
                  </p>
                  <p className="text-white font-semibold text-[1.05rem] leading-snug">
                    {site.address}
                  </p>
                  <p className="text-white/35 text-[0.85rem] mt-1">
                    Режим работы: пн–пт, 9:00–18:00
                  </p>
                </div>

              </div>

              {/* Кнопка звонка */}
              <a
                href={`tel:${site.phone.replace(/\D/g, "")}`}
                className="
                  inline-flex items-center justify-center gap-3
                  w-full sm:w-auto
                  bg-[#E60000] hover:bg-[#c40000]
                  hover:shadow-[0_0_28px_rgba(230,0,0,0.30)]
                  text-white font-bold text-[14px]
                  px-8 py-4 rounded-sm
                  active:scale-[0.98] transition-all duration-200
                "
              >
                {/* Иконка телефона */}
                <svg
                  width="16" height="16" viewBox="0 0 16 16" fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 2h2.8l1.1 2.8-1.6 1a8.1 8.1 0 0 0 4.4 4.4l1-1.6L14 9.7V12.5A1.5 1.5 0 0 1 12.5 14C6.7 14 2 9.3 2 3.5A1.5 1.5 0 0 1 3.5 2Z"
                    stroke="currentColor" strokeWidth="1.3"
                    strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                Позвонить
              </a>
            </div>

            {/* ── Правая: заглушка карты ── */}
            <div
              className="relative flex items-center justify-center min-h-[320px] lg:min-h-0
                         rounded-2xl overflow-hidden border border-white/[0.07]"
              style={{
                background:
                  "linear-gradient(135deg, #111318 0%, #0e1014 40%, #13120f 100%)",
              }}
            >
              {/* Сетка-текстура */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.035]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 47px, rgba(255,255,255,1) 47px, rgba(255,255,255,1) 48px)," +
                    "repeating-linear-gradient(90deg, transparent, transparent 47px, rgba(255,255,255,1) 47px, rgba(255,255,255,1) 48px)",
                }}
              />

              {/* Декоративная точка-пин */}
              <div className="relative z-10 flex flex-col items-center gap-4 text-center px-8">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-[#51b807]/15 border border-[#51b807]/30 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-[#51b807]" />
                  </div>
                  {/* Пульс */}
                  <div className="absolute inset-0 rounded-full border border-[#51b807]/20 scale-150 opacity-50" />
                </div>
                <div>
                  <p className="text-white/50 font-semibold text-[0.9rem]">
                    Оренбург, Просторная, 19
                  </p>
                  <p className="text-white/20 text-[0.78rem] mt-1">
                    Карта будет подключена
                  </p>
                </div>
              </div>

              {/* Угловые метки — декоративные координаты */}
              <span className="absolute top-4 left-5 text-white/10 text-[10px] font-mono tracking-wider select-none">
                51.7727° N
              </span>
              <span className="absolute top-4 right-5 text-white/10 text-[10px] font-mono tracking-wider select-none">
                55.0988° E
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="bg-[#0c0d0f]"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Название + год */}
          <p className="text-white/25 text-[12px] tracking-widest font-medium uppercase">
            © {year} {site.name}
          </p>

          {/* Ссылка на политику */}
          <a
            href="/policy"
            className="text-white/20 text-[12px] hover:text-white/45 transition-colors underline underline-offset-2"
          >
            Политика обработки персональных данных
          </a>
        </div>
      </footer>
    </>
  );
}
