"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

type Project = {
  title: string;
  client: string;
  type: string;
  description: string;
  images: string[];
};

const projects: Project[] = [
  {
    title: "Работы по перепланировке дополнительного офиса",
    client: "СБЕР",
    type: "Коммерческий объект",
    description:
      "Компания «СТРОЙ ТЕХНОЛОГИЯ» выполнила работы по перепланировке дополнительного офиса ПАО СБЕРБАНК в Оренбургской области, г. Гай, ул. Ленина 23.",
    images: [
      "/images/projects/project-1/image-1.png",
      "/images/projects/project-1/image-2.png",
      "/images/projects/project-1/image-3.png",
    ],
  },
  {
    title: "Работы по перепланировке структурного подразделения",
    client: "СБЕР",
    type: "Коммерческий объект",
    description:
      "Выполнен комплекс работ по перепланировке структурного подразделения ПАО СБЕРБАНК в Оренбургской области, г. Орск, Советская 63.",
    images: [
      "/images/projects/project-2/image-1.png",
      "/images/projects/project-2/image-2.png",
      "/images/projects/project-2/image-3.png",
    ],
  },
  {
    title: "Строительство административно-производственного комплекса",
    client: "КД",
    type: "Промышленный объект",
    description:
      "Двухэтажный административно-производственный комплекс. Выполнены строительные работы, фундамент, наружные стены и подготовка объекта к дальнейшей эксплуатации.",
    images: [
      "/images/projects/project-3/image-1.png",
      "/images/projects/project-3/image-2.png",
      "/images/projects/project-3/image-3.png",
    ],
  },
  {
    title: "Строительство торгово-офисного комплекса с гостиницей",
    client: "ССК",
    type: "Коммерческая недвижимость",
    description:
      "Многофункциональный торгово-офисный комплекс с гостиницей в Оренбурге. Работы выполнены с учетом требований коммерческой эксплуатации объекта.",
    images: [
      "/images/projects/project-4/image-1.png",
      "/images/projects/project-4/image-2.png",
      "/images/projects/project-4/image-3.png",
    ],
  },
  {
    title: "Строительство административно-производственного комплекса",
    client: "КД",
    type: "Промышленный объект",
    description:
      "Комплекс строительных работ для административно-производственного объекта: коробка здания, наружные стены, конструктивные элементы и подготовка к сдаче.",
    images: [
      "/images/projects/project-5/image-1.png",
      "/images/projects/project-5/image-2.png",
      "/images/projects/project-5/image-3.png",
    ],
  },
];

function SberCheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#51b807]"
    >
      <path
        d="M20 6L9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectNavArrows({
  onPrev,
  onNext,
  className = "",
}: {
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        type="button"
        aria-label="Предыдущий проект"
        onClick={onPrev}
        className="
          flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10
          text-white transition-colors duration-300 hover:bg-[#51b807] hover:text-black sm:h-12 sm:w-12
        "
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 18l-6-6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Следующий проект"
        onClick={onNext}
        className="
          flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10
          text-white transition-colors duration-300 hover:bg-[#51b807] hover:text-black sm:h-12 sm:w-12
        "
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 18l6-6-6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

function ActiveProjectCard({
  project,
  activeImage,
  setActiveImage,
}: {
  project: Project;
  activeImage: number;
  setActiveImage: Dispatch<SetStateAction<number>>;
}) {
  const prevImg = () => {
    setActiveImage((current) =>
      current === 0 ? project.images.length - 1 : current - 1,
    );
  };

  const nextImg = () => {
    setActiveImage((current) =>
      current === project.images.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <div className="grid min-w-0 grid-cols-1 gap-0 lg:grid-cols-[1.15fr_0.85fr]">
      <div
        className="
          group relative h-[280px] min-h-0 min-w-0 shrink-0 overflow-hidden rounded-t-[28px] sm:h-[340px] lg:h-[min(420px,52vw)] lg:max-h-[440px]
          lg:rounded-l-[32px] lg:rounded-t-none lg:rounded-br-none lg:rounded-tr-none
        "
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${project.title}-img-${activeImage}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={project.images[activeImage]!}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority={false}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          aria-label="Предыдущее фото"
          onClick={prevImg}
          className="
            absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full
            bg-[#E60000] text-white shadow-lg transition hover:scale-105 active:scale-95 sm:h-[44px] sm:w-[44px]
          "
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Следующее фото"
          onClick={nextImg}
          className="
            absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full
            bg-[#E60000] text-white shadow-lg transition hover:scale-105 active:scale-95 sm:h-[44px] sm:w-[44px]
          "
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 18l6-6-6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

        <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-2 px-4">
          {project.images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Фото ${i + 1}`}
              aria-current={i === activeImage}
              onClick={() => setActiveImage(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeImage ? "w-6 bg-[#51b807]" : "w-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className="
          flex min-w-0 flex-col justify-center gap-5 border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10
        "
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#51b807]">
          {project.type}
        </span>

        <h3 className="text-xl font-black leading-snug tracking-tight text-white sm:text-[1.4rem] lg:text-[1.5rem]">
          {project.title}
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-[0.9rem]">
          <span className="text-white/60">Заказчик:</span>
          <span
            className="
              inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06]
              px-3 py-1.5 text-sm font-bold tracking-tight text-white shadow-inner shadow-black/15
            "
          >
            {project.client === "СБЕР" && <SberCheckIcon />}
            {project.client}
          </span>
        </div>

        <p className="text-[0.95rem] leading-relaxed text-white/60">{project.description}</p>

        <a
          href="#contacts"
          className="
            mt-1 inline-flex w-fit min-h-[48px] items-center justify-center rounded-xl border border-white/20 px-6 py-3.5
            text-[13px] font-semibold text-white transition-all duration-200 hover:border-[#E60000] hover:bg-[#E60000]
            hover:text-white
          "
        >
          Получить консультацию
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [activeProject]);

  const total = projects.length;
  const project = projects[activeProject]!;

  const nextProject = () => {
    setActiveProject((i) => (i === total - 1 ? 0 : i + 1));
  };

  const prevProject = () => {
    setActiveProject((i) => (i === 0 ? total - 1 : i - 1));
  };

  const counterLabel = `${String(activeProject + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <section id="projects" className="overflow-x-hidden bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] min-w-0 px-4 sm:px-6 lg:px-8">
        <header className="mb-8 flex min-w-0 flex-col gap-6 lg:mb-12 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="min-w-0 max-w-3xl">
            <h2 className="mb-4 font-black leading-tight tracking-tight text-white text-[clamp(1.75rem,3.5vw,2.75rem)]">
              Реализованные проекты
            </h2>
            <p className="text-[1rem] leading-relaxed text-white/60">
              Показываем реальные объекты: офисы, коммерческие помещения, промышленные здания и
              инженерные работы в Оренбурге и области.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center justify-end gap-4 lg:w-auto lg:flex-col lg:items-end lg:justify-center lg:gap-5">
            <span className="font-mono text-2xl font-bold tabular-nums tracking-tight text-white sm:text-3xl">
              {counterLabel}
            </span>
            <ProjectNavArrows className="hidden lg:flex" onPrev={prevProject} onNext={nextProject} />
          </div>
        </header>

        <div className="mb-6 min-w-0 lg:mb-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="
                overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04]
                shadow-[0_24px_80px_rgba(0,0,0,0.5)] lg:shadow-[0_32px_100px_rgba(0,0,0,0.55)]
              "
            >
              <ActiveProjectCard
                project={project}
                activeImage={activeImage}
                setActiveImage={setActiveImage}
              />
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mb-6 flex justify-center lg:hidden">
          <ProjectNavArrows onPrev={prevProject} onNext={nextProject} />
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 lg:mb-10">
          {projects.map((_, i) => (
            <button
              key={`dot-${i}`}
              type="button"
              aria-label={`Проект ${i + 1}`}
              aria-current={i === activeProject}
              onClick={() => setActiveProject(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeProject ? "w-8 bg-[#51b807]" : "w-2 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
        </div>

        <div className="mt-8 grid min-w-0 grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-5 lg:gap-4">
          {projects.map((p, i) => (
            <button
              key={`preview-${i}`}
              type="button"
              onClick={() => setActiveProject(i)}
              aria-current={i === activeProject}
              aria-label={`Открыть проект: ${p.title}`}
              className={`
                relative h-[120px] min-w-0 overflow-hidden rounded-2xl border-2 text-left transition-all duration-300
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51b807]
                ${i === activeProject ? "border-[#51b807] opacity-100 shadow-[0_0_0_1px_rgba(81,184,7,0.35)]" : "border-transparent opacity-60 hover:opacity-100"}
              `}
            >
              <Image
                src={p.images[0]!}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 45vw, 18vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />
              <div className="absolute inset-0 flex flex-col justify-end p-2.5 sm:p-3">
                <span className="mb-1 line-clamp-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#51b807] sm:text-[10px]">
                  {p.type}
                </span>
                <span className="line-clamp-2 text-[11px] font-bold leading-snug text-white sm:text-xs">
                  {p.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
