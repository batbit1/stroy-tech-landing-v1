import site from "@/data/site";

type Step = { title: string; text: string };

const isLast = (index: number) => index === site.process.length - 1;

export default function Process() {
  return (
    <section id="process" className="bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Шапка */}
        <div className="max-w-2xl mb-14 sm:mb-20">
          <span className="block text-[#51b807] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
            Процесс
          </span>
          <h2 className="text-white font-black text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight tracking-tight mb-5">
            Как мы работаем
          </h2>
          <p className="text-white/45 text-[0.95rem] leading-relaxed">
            Прозрачный процесс от первой консультации до сдачи дома или объекта.
            Фиксируем расчет стоимости, этапы и сроки — вы понимаете, что
            происходит на каждом шаге.
          </p>
        </div>

        {/* Timeline */}
        <ol className="relative">
          {site.process.map((step: Step, index: number) => (
            <li
              key={step.title}
              className="group relative flex gap-8 sm:gap-14"
            >
              {/* Левая колонка: номер + вертикальная линия */}
              <div className="flex flex-col items-center flex-shrink-0 w-10">
                {/* Точка-номер */}
                <div
                  className="
                    relative z-10 flex items-center justify-center
                    w-10 h-10 rounded-full flex-shrink-0
                    border border-white/[0.10] bg-[#13151a]
                    group-hover:border-[#51b807]/60
                    transition-colors duration-300
                  "
                >
                  <span className="text-[#51b807] text-[11px] font-black tracking-wider">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Вертикальная линия вниз */}
                {!isLast(index) && (
                  <div
                    className="flex-1 w-px mt-1"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.04) 100%)",
                    }}
                  />
                )}
              </div>

              {/* Правая колонка: контент */}
              <div className={`flex-1 pb-12 ${isLast(index) ? "pb-0" : ""}`}>
                <div
                  className="
                    group/card flex flex-col gap-2.5 p-7 -mx-2 rounded-xl
                    hover:bg-[#13151a]
                    transition-colors duration-300
                  "
                >
                  {/* Подпись "шаг N" */}
                  <span className="text-white/20 text-[11px] tracking-[0.15em] uppercase font-medium">
                    Шаг {index + 1}
                  </span>

                  <h3 className="text-white font-bold text-[1.05rem] leading-snug
                                 group-hover/card:text-white transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-white/40 text-[0.875rem] leading-relaxed">
                    {step.text}
                  </p>

                  {/* Красная черта — появляется при hover */}
                  <span
                    className="block mt-1 h-[1.5px] w-0 bg-[#51b807]/50
                               group-hover/card:w-10
                               transition-all duration-400 rounded-full"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* CTA-полоса */}
        <div
          className="mt-20 flex flex-col sm:flex-row sm:items-center sm:justify-between
                     gap-6 p-8 sm:p-10 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, #16181d 0%, #13151a 100%)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p className="text-white/60 text-[0.95rem] leading-relaxed max-w-lg">
            Начните с консультации — уточним тип объекта, участок, бюджет
            и подготовим предварительный расчет стоимости строительства.
          </p>
          <a
            href="#contacts"
            className="
              flex-shrink-0 inline-flex items-center gap-3
              text-[13px] font-bold text-white whitespace-nowrap
              px-7 py-4 rounded-sm
              bg-[#E60000] hover:bg-[#c40000]
              hover:shadow-[0_0_28px_rgba(230,0,0,0.30)]
              active:scale-[0.98] transition-all duration-200
            "
          >
            Получить консультацию
            <svg
              width="14" height="14" viewBox="0 0 14 14" fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
