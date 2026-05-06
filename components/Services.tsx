"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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

/** Индекс фона по исходному порядку услуги (не по позиции в secondary). */
const servicePattern = [0, 1, 2, 3, 4];

function serviceBg(originalIndex: number): string {
  return serviceBackgrounds[servicePattern[originalIndex]!]!;
}

function GridMesh({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-[2] overflow-hidden rounded-[inherit] opacity-[0.08] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }}
    />
  );
}

function FeaturedCardInner({
  service,
  originalIndex,
  isExpandLayout,
  isExpanded,
  onToggleExpand,
  expandedObserveRef,
}: {
  service: Service;
  originalIndex: number;
  isExpandLayout: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  expandedObserveRef: (el: HTMLElement | null) => void;
}) {
  const bg = serviceBg(originalIndex);
  const num = String(originalIndex + 1).padStart(2, "0");

  return (
    <article
      ref={expandedObserveRef}
      className={[
        "group relative flex h-full min-h-[560px] w-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-[#13151a] transition-all duration-300 ease-out hover:border-[#51b807]/40 lg:min-h-[620px]",
        isExpandLayout && isExpanded ? "max-lg:border-[#51b807]/40" : "",
        isExpandLayout && !isExpanded ? "max-lg:max-h-[400px] max-lg:min-h-0" : "",
        isExpandLayout && isExpanded
          ? "max-lg:max-h-[min(92vh,920px)] max-lg:min-h-[480px]"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        aria-hidden
        className={[
          "pointer-events-none absolute inset-0 z-0 bg-cover bg-left-top brightness-110 contrast-110 saturate-110",
          "opacity-[0.48] transition-all duration-300 ease-out group-hover:scale-105 group-hover:opacity-[0.62]",
          isExpandLayout && isExpanded ? "max-lg:opacity-[0.62] max-lg:scale-105" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          backgroundImage: `url(${bg})`,
          backgroundPosition: "left top",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/35 to-black/25"
      />

      <GridMesh />

      <div className="pointer-events-none absolute right-6 top-6 z-20 max-w-[min(100%,220px)] text-right sm:right-8 sm:top-8 lg:right-10 lg:top-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#51b807]">Активная услуга</p>
        <p className="mt-2 text-[11px] leading-snug text-white/50 lg:hidden">Выберите направление ниже</p>
        <p className="mt-2 hidden text-[11px] leading-snug text-white/50 lg:block">Выберите направление справа</p>
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-end p-8 sm:p-10 lg:p-12">
        <div className="rounded-2xl bg-black/20 px-5 py-5 backdrop-blur-[1px] sm:px-6 sm:py-6">
          <span className="mb-3 block font-mono text-sm font-black tracking-[0.3em] text-[#51b807]">{num}</span>

          <h3 className="mb-4 max-w-xl font-black tracking-tight text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.15] text-white">
            {service.title}
          </h3>

          <p
            className={[
              "mb-8 max-w-md text-[0.95rem] leading-relaxed text-white/[0.72]",
              isExpandLayout && !isExpanded ? "max-lg:line-clamp-3 max-lg:mb-4" : "",
              isExpandLayout && isExpanded ? "max-lg:line-clamp-none" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {service.text}
          </p>

          {isExpandLayout ? (
            <button
              type="button"
              onClick={onToggleExpand}
              className="pointer-events-auto inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#51b807]"
            >
              {isExpanded ? (
                <>
                  Свернуть
                  <span aria-hidden className="inline-block">
                    ↑
                  </span>
                </>
              ) : (
                <>
                  Подробнее
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 ease-out"
                  >
                    →
                  </span>
                </>
              )}
            </button>
          ) : (
            <a
              href="#contact"
              className="pointer-events-auto group/link inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#51b807]"
            >
              Подробнее
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 ease-out group-hover/link:translate-x-2"
              >
                →
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function CompactServiceCard({
  service,
  originalIndex,
  onActivate,
  isExpandLayout,
  isExpanded,
  onToggleExpand,
  expandedObserveRef,
}: {
  service: Service;
  originalIndex: number;
  onActivate: () => void;
  isExpandLayout: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  expandedObserveRef: (el: HTMLElement | null) => void;
}) {
  const bg = serviceBg(originalIndex);
  const num = String(originalIndex + 1).padStart(2, "0");

  const tiltSurfaceClass = [
    "relative isolate flex h-full min-h-[280px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#13151a]",
    "transition-all duration-300 ease-out",
    "max-lg:overflow-x-hidden",
    isExpandLayout &&
      (isExpanded
        ? "max-lg:max-h-[640px] max-lg:min-h-0 max-lg:aspect-auto border-[#51b807]/40 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
        : "max-lg:max-h-[260px] max-lg:aspect-[1/1.08] border-white/10"),
    "lg:min-h-0",
    "group-hover/comp:border-[#51b807]/50 group-hover/comp:shadow-[0_20px_60px_rgba(0,0,0,0.45)]",
  ]
    .filter(Boolean)
    .join(" ");

  const imageLayerClass = [
    "pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-cover bg-left-top brightness-110 contrast-110 saturate-110",
    "opacity-[0.42] transition-all duration-300 ease-out group-hover:scale-105 group-hover:opacity-[0.58]",
    isExpandLayout && isExpanded ? "max-lg:opacity-[0.58] max-lg:scale-105" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <TiltCard group className={tiltSurfaceClass}>
      <div
        aria-hidden
        className={imageLayerClass}
        style={{
          backgroundImage: `url(${bg})`,
          backgroundPosition: "left top",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[inherit] bg-gradient-to-br from-black/50 via-black/45 to-black/70"
      />

      <GridMesh />

      <div className="relative z-10 flex h-full min-h-0 flex-col overflow-x-hidden p-4 sm:p-5">
        <div className="flex h-full min-h-0 flex-col justify-between gap-3 rounded-2xl bg-black/20 px-3 py-3 backdrop-blur-[1px] sm:px-4 sm:py-4">
          <div className="min-h-0 space-y-2 overflow-y-auto overflow-x-hidden">
            <span className="font-mono text-[11px] font-black uppercase tracking-[0.28em] text-[#51b807]">{num}</span>

            <h3
              className={[
                "font-black tracking-tight text-[1.05rem] leading-snug text-white sm:text-[1.12rem]",
                isExpandLayout && isExpanded ? "line-clamp-none" : "line-clamp-3",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {service.title}
            </h3>

            <p
              className={[
                "text-[0.875rem] leading-relaxed text-white/65",
                isExpandLayout && isExpanded ? "line-clamp-none" : "line-clamp-3",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {service.text}
            </p>
          </div>

          <div className="shrink-0">
            {isExpandLayout ? (
              <button
                type="button"
                data-expand-toggle
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleExpand();
                }}
                className="inline-flex items-center gap-2 text-left text-[11px] font-medium text-white/80 transition-colors hover:text-[#51b807]"
              >
                {isExpanded ? (
                  <>
                    Свернуть
                    <span aria-hidden>↑</span>
                  </>
                ) : (
                  <>
                    Подробнее
                    <span aria-hidden>→</span>
                  </>
                )}
              </button>
            ) : (
              <>
                <p className="text-[11px] font-medium text-white/45">Нажмите, чтобы раскрыть</p>
                <span
                  aria-hidden
                  className="mt-2 block h-[2px] w-10 bg-[#51b807]/0 transition-all duration-500 group-hover:w-full group-hover:bg-[#51b807]"
                />
              </>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  );

  if (isExpandLayout) {
    return (
      <div
        ref={expandedObserveRef}
        role="button"
        tabIndex={0}
        aria-label={`Показать услугу ${service.title}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            const t = e.target as HTMLElement;
            if (t.closest("[data-expand-toggle]")) return;
            e.preventDefault();
            onActivate();
          }
        }}
        onClick={(e) => {
          const t = e.target as HTMLElement;
          if (t.closest("[data-expand-toggle]")) return;
          onActivate();
        }}
        className="
          group/comp relative isolate flex h-full min-h-0 min-w-0 w-full cursor-pointer flex-col overflow-hidden rounded-[28px]
          border-0 bg-transparent p-0 text-left outline-none transition-transform duration-500
          hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#51b807]
          focus-visible:ring-offset-2 focus-visible:ring-offset-[#101114]
        "
      >
        {inner}
      </div>
    );
  }

  return (
    <button
      type="button"
      ref={expandedObserveRef}
      onClick={onActivate}
      aria-label={`Показать услугу ${service.title}`}
      className="
        group/comp relative isolate flex h-full min-h-[280px] min-w-0 w-full cursor-pointer flex-col overflow-hidden rounded-[28px] border-0
        bg-transparent p-0 text-left outline-none max-lg:aspect-[1/1.08] transition-transform duration-500
        hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#51b807]
        focus-visible:ring-offset-2 focus-visible:ring-offset-[#101114] lg:min-h-0 lg:aspect-auto
      "
    >
      {inner}
    </button>
  );
}

type SecondaryItem = { service: Service; index: number };

function CompactServiceSlot({
  item,
  onActivate,
  isExpandLayout,
  expandedIndex,
  onToggleExpand,
  setObserveEl,
}: {
  item: SecondaryItem;
  onActivate: () => void;
  isExpandLayout: boolean;
  expandedIndex: number | null;
  onToggleExpand: (index: number) => void;
  setObserveEl: (el: HTMLElement | null) => void;
}) {
  const observeRef = useCallback(
    (el: HTMLElement | null) => {
      if (!isExpandLayout) return;
      if (expandedIndex === item.index) {
        setObserveEl(el);
      }
    },
    [isExpandLayout, expandedIndex, item.index, setObserveEl],
  );

  return (
    <CompactServiceCard
      service={item.service}
      originalIndex={item.index}
      onActivate={onActivate}
      isExpandLayout={isExpandLayout}
      isExpanded={expandedIndex === item.index}
      onToggleExpand={() => onToggleExpand(item.index)}
      expandedObserveRef={observeRef}
    />
  );
}

export default function Services() {
  const services = site.services.slice(0, 5) as Service[];
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isExpandLayout, setIsExpandLayout] = useState(false);
  const [observeEl, setObserveEl] = useState<HTMLElement | null>(null);
  const expandStartedAtRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const apply = () => setIsExpandLayout(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!isExpandLayout) {
      setExpandedIndex(null);
    }
  }, [isExpandLayout]);

  useEffect(() => {
    if (expandedIndex === null) {
      setObserveEl(null);
    } else {
      expandStartedAtRef.current =
        typeof performance !== "undefined" ? performance.now() : Date.now();
    }
  }, [expandedIndex]);

  useLayoutEffect(() => {
    if (!isExpandLayout || !observeEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const now =
          typeof performance !== "undefined" ? performance.now() : Date.now();
        if (now - expandStartedAtRef.current < 420) return;
        if (entry.intersectionRatio < 0.25) {
          setExpandedIndex(null);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "0px" },
    );
    observer.observe(observeEl);
    return () => observer.disconnect();
  }, [observeEl, isExpandLayout]);

  const featuredObserveRef = useCallback(
    (el: HTMLElement | null) => {
      if (!isExpandLayout) return;
      if (expandedIndex === activeIndex) {
        setObserveEl(el);
      }
    },
    [isExpandLayout, expandedIndex, activeIndex],
  );

  const toggleExpand = useCallback(
    (index: number) => {
      if (!isExpandLayout) return;
      setExpandedIndex((prev) => (prev === index ? null : index));
    },
    [isExpandLayout],
  );

  const activeService = services[activeIndex];
  const secondaryServices = services
    .map((service, index) => ({ service, index }))
    .filter((item) => item.index !== activeIndex);

  if (!activeService) return null;

  return (
    <section id="services" className="overflow-x-hidden bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.header
          className="mb-12 max-w-2xl lg:mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportCard}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.28em] text-[#51b807]">
            Услуги
          </span>
          <h2 className="mb-5 font-black tracking-tight text-white text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight">
            Строительство и реконструкция под ключ
          </h2>
          <p className="text-[1rem] leading-relaxed text-white/60">
            Частные дома, коммерческие и промышленные объекты в Оренбурге и Оренбургской области. Берём на себя
            полный цикл: от расчёта стоимости и проекта до сдачи объекта с документами.
          </p>
        </motion.header>

        <div className="grid min-w-0 gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-stretch">
          <div className="featured-slot relative min-h-[560px] min-w-0 w-full overflow-hidden rounded-[32px] max-lg:overflow-visible lg:min-h-[620px] lg:h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                className="h-full min-h-[560px] w-full lg:min-h-[620px]"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <FeaturedCardInner
                  service={activeService}
                  originalIndex={activeIndex}
                  isExpandLayout={isExpandLayout}
                  isExpanded={expandedIndex === activeIndex}
                  onToggleExpand={() => toggleExpand(activeIndex)}
                  expandedObserveRef={featuredObserveRef}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="
              grid min-h-0 min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:h-full lg:min-h-[620px] lg:grid-cols-2
              lg:grid-rows-2 lg:[grid-template-rows:repeat(2,minmax(0,1fr))]
            "
          >
            {secondaryServices.map((item, slotIndex) => (
              <CompactServiceSlot
                key={`compact-slot-${slotIndex}`}
                item={item}
                onActivate={() => {
                  setActiveIndex(item.index);
                  setExpandedIndex(null);
                }}
                isExpandLayout={isExpandLayout}
                expandedIndex={expandedIndex}
                onToggleExpand={toggleExpand}
                setObserveEl={setObserveEl}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
