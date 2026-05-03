import site from "@/data/site";

type Project = {
  title: string;
  category: string;
  text: string;
  gradient: string;
  accent: string;
};

export default function Projects() {
  return (
    <section id="projects" className="bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Шапка секции */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="block text-[#51b807] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
              Портфолио
            </span>
            <h2 className="text-white font-black text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight tracking-tight mb-4">
              Реализованные проекты
            </h2>
            <p className="text-white/45 text-[0.95rem] leading-relaxed">
              Частные дома, коммерческие и промышленные объекты в Оренбурге
              и Оренбургской области — реальные результаты для наших заказчиков.
            </p>
          </div>

          {/* Счётчик */}
          <div className="flex-shrink-0 text-right hidden sm:block">
            <p className="text-white font-black text-5xl leading-none">50+</p>
            <p className="text-white/35 text-[12px] mt-1.5 tracking-wide">завершённых проектов</p>
          </div>
        </div>

        {/* Сетка проектов */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {site.projects.map((project: Project, index: number) => (
            <li
              key={project.title}
              className="group flex flex-col rounded-2xl overflow-hidden
                         border border-white/[0.07] hover:border-white/20
                         bg-[#13151a] hover:-translate-y-1
                         transition-all duration-300 cursor-pointer"
            >
              {/* Визуальная заглушка */}
              <div
                className="relative h-52 overflow-hidden"
                style={{ background: project.gradient }}
              >
                {/* Цветное свечение-акцент */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                  style={{
                    background: `radial-gradient(ellipse 60% 70% at 30% 60%, ${project.accent}, transparent 70%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(ellipse 80% 80% at 50% 50%, ${project.accent}, transparent 65%)`,
                  }}
                />

                {/* Сетка-текстура */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.6) 39px, rgba(255,255,255,0.6) 40px)," +
                      "repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.6) 39px, rgba(255,255,255,0.6) 40px)",
                  }}
                />

                {/* Номер проекта */}
                <span className="absolute top-5 right-6 text-white/10 font-black text-6xl leading-none select-none">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Нижний фейд */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-16"
                  style={{ background: "linear-gradient(to top, #13151a, transparent)" }}
                />
              </div>

              {/* Текстовый блок */}
              <div className="flex flex-col flex-1 gap-3 px-8 py-7">
                <span className="text-[#51b807] text-[11px] font-bold tracking-[0.2em] uppercase">
                  {project.category}
                </span>

                <h3 className="text-white font-black text-[1.15rem] leading-snug tracking-tight">
                  {project.title}
                </h3>

                <p className="text-white/40 text-[0.875rem] leading-relaxed flex-1">
                  {project.text}
                </p>

                {/* Ссылка */}
                <div className="flex items-center gap-2 mt-3 pt-5 border-t border-white/[0.07]">
                  <span className="text-[13px] font-semibold text-white/30 group-hover:text-white/65 transition-colors duration-300">
                    Смотреть проект
                  </span>
                  <svg
                    width="14" height="14" viewBox="0 0 14 14" fill="none"
                    aria-hidden="true"
                    className="text-white/30 group-hover:text-white/65 translate-x-0 group-hover:translate-x-1.5 transition-all duration-300"
                  >
                    <path
                      d="M2 7h10M8 3l4 4-4 4"
                      stroke="currentColor" strokeWidth="1.5"
                      strokeLinecap="round" strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
