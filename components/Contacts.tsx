"use client";

import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import site from "@/data/site";

const year = new Date().getFullYear();

const PHONE_MOBILE = {
  title: "Мобильный",
  label: "+7 (961) 944-00-00",
  href: "tel:+79619440000",
};

const PHONE_OFFICE = {
  title: "Офис",
  label: "+7 (353) 260-56-56",
  href: "tel:+73532605656",
};

const ADDRESS = site.address;

const nameSuggestions = [
  "Александр",
  "Алексей",
  "Андрей",
  "Антон",
  "Артем",
  "Дмитрий",
  "Евгений",
  "Иван",
  "Илья",
  "Максим",
  "Михаил",
  "Никита",
  "Павел",
  "Роман",
  "Сергей",
  "Владимир",
  "Виктор",
  "Руслан",
  "Тимур",
  "Артур",
  "Денис",
  "Кирилл",
  "Николай",
  "Олег",
  "Юрий",
  "Мария",
  "Анна",
  "Елена",
  "Ольга",
  "Наталья",
  "Татьяна",
  "Екатерина",
  "Ирина",
  "Анастасия",
  "Юлия",
  "Светлана",
  "Виктория",
  "Дарья",
  "Ксения",
  "Алина",
  "Айдар",
  "Азат",
  "Амир",
  "Алишер",
  "Бахтиёр",
  "Дамир",
  "Ильдар",
  "Марат",
  "Рамиль",
  "Рустам",
  "Фарид",
  "Эльдар",
  "Азамат",
  "Бекзат",
  "Нурлан",
  "Тимур",
  "Шахрух",
  "Гульнара",
  "Зарина",
  "Мадина",
  "Амина",
  "Лейла",
  "Сабина",
  "Фарида",
  "Динара",
  "Назгуль",
];

const MAP_SRC =
  "https://yandex.com/map-widget/v1/?ll=55.157681%2C51.837881&z=16&pt=55.157681%2C51.837881%2Cpm2rdm";

function normalizePhoneDigits(value: string): string {
  let d = value.replace(/\D/g, "");
  if (d.length === 0) return "7";
  if (d[0] === "8") d = "7" + d.slice(1);
  else if (d[0] !== "7") d = "7" + d;
  return d.slice(0, 11);
}

function formatPhone(digits: string): string {
  if (!digits || digits[0] !== "7") {
    digits = normalizePhoneDigits(digits);
  }
  const len = digits.length;
  if (len <= 1) return "+7";
  if (len <= 4) {
    return "+7 (" + digits.slice(1);
  }
  const a = digits.slice(1, 4);
  const head = "+7 (" + a + ")";
  const restAfterA = digits.slice(4);
  if (len <= 7) {
    return head + " " + restAfterA;
  }
  const b = digits.slice(4, 7);
  const c = digits.slice(7, 9);
  const tail = digits.slice(9, 11);
  if (len === 8) return head + " " + b + "-" + c.slice(0, 1);
  if (len === 9) return head + " " + b + "-" + c;
  if (len === 10) return head + " " + b + "-" + c + "-" + tail.slice(0, 1);
  return head + " " + b + "-" + c + "-" + tail;
}

const hasLetter = (s: string) => /[a-zA-Zа-яА-ЯёЁ]/.test(s);

const inputClassName =
  "w-full min-h-[3rem] bg-[#0e1014] text-white text-[0.9rem] placeholder:text-white/20 " +
  "border border-white/[0.08] rounded-xl px-4 py-2.5 outline-none focus:border-[#51b807]/70 transition-colors duration-200";

const viewportSoft = { once: true as const, amount: 0.12 as const };

function ModalShell({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative max-h-[min(90vh,720px)] w-full max-w-[520px] overflow-y-auto rounded-[28px] border border-white/10 bg-[#13151a] shadow-[0_30px_120px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-xl text-white/55 transition hover:bg-white/10 hover:text-white"
          aria-label="Закрыть"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <div className="p-6 pt-14 sm:p-8 sm:pt-16">{children}</div>
      </div>
    </div>
  );
}

function LeadFormModalBody({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const nameBlurTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const successCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [name, setName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("7");
  const [comment, setComment] = useState("");
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  useEffect(() => {
    return () => {
      if (successCloseTimer.current) clearTimeout(successCloseTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!open && successCloseTimer.current) {
      clearTimeout(successCloseTimer.current);
      successCloseTimer.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setName("");
    setPhoneDigits("7");
    setComment("");
    setSuccess(false);
    setError(false);
    setNameError(false);
    setPhoneError(false);
    setIsLoading(false);
    setIsNameFocused(false);
    if (successCloseTimer.current) {
      clearTimeout(successCloseTimer.current);
      successCloseTimer.current = null;
    }
  }, [open]);

  const filteredSuggestions = useMemo(() => {
    const q = name;
    if (!hasLetter(q)) return [];
    const lower = q.toLowerCase();
    return nameSuggestions
      .filter((s) => s.toLowerCase().startsWith(lower))
      .slice(0, 6);
  }, [name]);

  const showNameSuggestions =
    isNameFocused && filteredSuggestions.length > 0;

  const scheduleCloseAfterSuccess = useCallback(() => {
    if (successCloseTimer.current) clearTimeout(successCloseTimer.current);
    successCloseTimer.current = setTimeout(() => {
      successCloseTimer.current = null;
      onClose();
    }, 1500);
  }, [onClose]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(false);
    setNameError(false);
    setPhoneError(false);

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setNameError(true);
      return;
    }
    if (phoneDigits.length !== 11) {
      setPhoneError(true);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: formatPhone(phoneDigits),
          comment: comment.trim() || undefined,
        }),
      });

      if (!res.ok) {
        setError(true);
        return;
      }

      const data = (await res.json()) as { ok?: boolean };
      if (!data.ok) {
        setError(true);
        return;
      }

      setName("");
      setPhoneDigits("7");
      setComment("");
      setSuccess(true);
      scheduleCloseAfterSuccess();
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <h3 className="pr-10 text-xl font-bold tracking-tight text-white">
        Оставить заявку
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/60">
        Оставьте контакты — свяжемся с вами и уточним детали проекта.
      </p>

      {success ? (
        <p className="mt-10 text-center text-[0.95rem] leading-relaxed text-[#51b807]">
          Заявка отправлена. Мы свяжемся с вами в ближайшее время.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-3.5"
          noValidate
        >
          <div className="relative flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-white/40">
              Имя
            </label>
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setNameError(false);
              }}
              onFocus={() => {
                if (nameBlurTimeout.current) {
                  clearTimeout(nameBlurTimeout.current);
                  nameBlurTimeout.current = null;
                }
                setIsNameFocused(true);
              }}
              onBlur={() => {
                nameBlurTimeout.current = setTimeout(() => {
                  setIsNameFocused(false);
                  nameBlurTimeout.current = null;
                }, 150);
              }}
              placeholder="Как вас зовут?"
              className={inputClassName}
            />
            {nameError ? (
              <p className="text-[0.75rem] text-red-400/90">Введите имя</p>
            ) : null}
            {showNameSuggestions ? (
              <div
                className="absolute top-full left-0 right-0 z-30 mt-1 max-h-56 overflow-auto rounded-2xl border border-white/10 bg-[#13151a] shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
                role="listbox"
              >
                <div className="px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#51b807]">
                  Выбрать имя
                </div>
                {filteredSuggestions.map((item, index) => (
                  <button
                    key={`${index}-${item}`}
                    type="button"
                    role="option"
                    className="w-full px-4 py-2.5 text-left text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
                    onMouseDown={(ev) => {
                      ev.preventDefault();
                      if (nameBlurTimeout.current) {
                        clearTimeout(nameBlurTimeout.current);
                        nameBlurTimeout.current = null;
                      }
                      setName(item);
                      setIsNameFocused(false);
                      setNameError(false);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-white/40">
              Телефон
            </label>
            <input
              type="tel"
              name="phone"
              inputMode="numeric"
              autoComplete="tel"
              value={formatPhone(phoneDigits)}
              onChange={(e) => {
                setPhoneDigits(normalizePhoneDigits(e.target.value));
                setPhoneError(false);
              }}
              onFocus={() => {
                if (phoneDigits.length === 0) setPhoneDigits("7");
              }}
              placeholder="+7 (___) ___-__-__"
              className={inputClassName}
            />
            {phoneError ? (
              <p className="text-[0.75rem] text-red-400/90">
                Введите номер телефона полностью
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-white/40">
              Комментарий
            </label>
            <textarea
              name="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Кратко опишите объект или задачу"
              rows={4}
              className={`${inputClassName} min-h-[7rem] resize-none py-3`}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="
              mt-2 flex h-14 w-full items-center justify-center rounded-2xl
              bg-[#E60000] text-[15px] font-bold text-white transition-all
              hover:bg-[#c40000] hover:shadow-[0_0_28px_rgba(230,0,0,0.35)]
              active:scale-[0.99] disabled:pointer-events-none disabled:opacity-70
            "
          >
            {isLoading ? "Отправляем..." : "Отправить заявку"}
          </button>

          {error ? (
            <p className="text-center text-[0.85rem] text-red-400/90">
              Не удалось отправить заявку. Попробуйте позвонить нам.
            </p>
          ) : null}

          <p className="text-center text-[10px] leading-relaxed text-white/25 sm:text-[11px]">
            Нажимая на кнопку, вы соглашаетесь с{" "}
            <a
              href="/policy"
              className="underline underline-offset-2 hover:text-white/45"
            >
              политикой обработки персональных данных
            </a>
            .
          </p>
        </form>
      )}
    </>
  );
}

export default function Contacts() {
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);

  return (
    <>
      <motion.section
        id="contact"
        className="overflow-x-hidden bg-[#101114] py-14 sm:py-[4.5rem] lg:py-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportSoft}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="mx-auto min-w-0 max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div
            className="min-w-0 overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.035] shadow-[0_30px_120px_rgba(0,0,0,0.35)]"
          >
            <div
              className="grid min-w-0 grid-cols-1 items-stretch lg:grid-cols-[0.85fr_1.15fr] lg:min-h-[420px]"
            >
              <div className="flex min-h-[420px] flex-col justify-center p-6 sm:p-8 lg:p-10">
                <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#51b807]">
                  СВЯЗАТЬСЯ С НАМИ
                </span>
                <h2 className="mb-3 font-black tracking-tight text-white text-[clamp(1.45rem,2.8vw,2rem)] leading-tight">
                  Обсудим ваш проект?
                </h2>
                <p className="max-w-lg text-[0.92rem] leading-relaxed text-white/60 sm:text-[0.95rem]">
                  Оставьте заявку или позвоните — подскажем оптимальный формат
                  работ и подготовим предварительный расчёт.
                </p>
                <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                  <p className="text-sm font-medium text-white">{ADDRESS}</p>
                  <p className="mt-1 text-xs text-white/50">
                    Пн–Пт · 09:00–18:00
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:gap-4 lg:flex-row">
                  <button
                    type="button"
                    onClick={() => setPhoneModalOpen(true)}
                    className="
                      flex h-14 w-full flex-1 items-center justify-center rounded-2xl
                      bg-[#E60000] text-[15px] font-bold text-white transition-all
                      hover:bg-[#c40000] hover:shadow-[0_0_28px_rgba(230,0,0,0.35)]
                      active:scale-[0.99] lg:flex-1
                    "
                  >
                    Позвонить
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormModalOpen(true)}
                    className="
                      flex h-14 w-full flex-1 items-center justify-center rounded-2xl
                      border border-[#51b807]/50 bg-transparent text-[15px] font-bold text-white
                      transition-all hover:bg-[#51b807] hover:text-black
                      active:scale-[0.99] lg:flex-1
                    "
                  >
                    Оставить заявку
                  </button>
                </div>
              </div>

              <div className="relative h-[360px] min-h-[360px] w-full min-w-0 overflow-hidden bg-[#0e1014] lg:h-full lg:min-h-[420px]">
                <iframe
                  title="Офис на Яндекс.Картах"
                  src={MAP_SRC}
                  width="100%"
                  height="100%"
                  frameBorder={0}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full min-h-full border-0 grayscale-[0.05] contrast-110"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  aria-hidden
                />
                <div className="pointer-events-auto absolute bottom-4 left-4 max-w-[min(calc(100%-2rem),280px)] rounded-2xl border border-white/15 bg-black/45 px-4 py-3 shadow-lg backdrop-blur-md">
                  <p className="text-sm font-medium text-white">{ADDRESS}</p>
                  <a
                    href="https://yandex.com/maps/-/CPWs560H"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-semibold text-[#51b807] transition hover:text-[#6fd612]"
                  >
                    Открыть в Яндекс.Картах
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <ModalShell
        open={phoneModalOpen}
        onClose={() => setPhoneModalOpen(false)}
      >
        <h3 className="pr-10 text-lg font-bold text-white">
          Выберите номер для звонка
        </h3>
        <div className="mt-6 flex flex-col gap-3">
          <a
            href={PHONE_MOBILE.href}
            onClick={() => setPhoneModalOpen(false)}
            className="block rounded-2xl border border-white/10 p-4 transition hover:border-[#51b807]/50 hover:bg-white/5"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-white/45">
              {PHONE_MOBILE.title}
            </p>
            <p className="mt-1 text-base font-semibold text-white sm:text-lg">
              {PHONE_MOBILE.label}
            </p>
          </a>
          <a
            href={PHONE_OFFICE.href}
            onClick={() => setPhoneModalOpen(false)}
            className="block rounded-2xl border border-white/10 p-4 transition hover:border-[#51b807]/50 hover:bg-white/5"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-white/45">
              {PHONE_OFFICE.title}
            </p>
            <p className="mt-1 text-base font-semibold text-white sm:text-lg">
              {PHONE_OFFICE.label}
            </p>
          </a>
        </div>
      </ModalShell>

      <ModalShell open={formModalOpen} onClose={() => setFormModalOpen(false)}>
        <LeadFormModalBody open={formModalOpen} onClose={() => setFormModalOpen(false)} />
      </ModalShell>

      <footer
        className="bg-[#0c0d0f]"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-[12px] font-medium uppercase tracking-widest text-white/25">
            © {year} {site.name}
          </p>
          <a
            href="/policy"
            className="text-[12px] text-white/20 underline underline-offset-2 transition-colors hover:text-white/45"
          >
            Политика обработки персональных данных
          </a>
        </div>
      </footer>
    </>
  );
}
