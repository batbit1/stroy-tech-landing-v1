"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import site from "@/data/site";

const highlights = [
  "Работаем в Оренбурге и Оренбургской области",
  "Дома, коммерческие и промышленные объекты под ключ",
  "Фиксируем стоимость и этапы в договоре",
  "Более 50 реализованных объектов с полным пакетом документов",
];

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

const inputClassName = `
  w-full bg-[#0e1014] text-white text-[0.9rem]
  placeholder:text-white/20
  border border-white/[0.08]
  rounded-lg px-4 py-3.5
  outline-none
  focus:border-[#51b807]/70
  transition-colors duration-200
`;

export default function CTA() {
  const nameBlurTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [name, setName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("7");
  const [comment, setComment] = useState("");
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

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

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(false);
    setSuccess(false);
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
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }

  const buttonLabel = isLoading
    ? "Отправляем..."
    : success
      ? "Заявка отправлена"
      : site.cta;

  return (
    <section className="bg-[#101114] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Большая карточка */}
        <div
          className="relative rounded-[28px] overflow-visible border border-white/[0.07]"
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
                <div className="flex flex-col gap-1.5 relative">
                  <label className="text-white/35 text-[11px] tracking-widest uppercase">
                    Имя
                  </label>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSuccess(false);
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
                    <p className="text-red-400/90 text-[0.8rem] leading-snug">
                      Введите имя
                    </p>
                  ) : null}
                  {showNameSuggestions ? (
                    <div
                      className="absolute top-full left-0 right-0 mt-2 bg-[#13151a] border border-white/10 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] z-30 overflow-hidden"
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
                          className="w-full text-left px-4 py-3 text-white/80 hover:bg-white/5 hover:text-white transition"
                          onMouseDown={(ev) => {
                            ev.preventDefault();
                            if (nameBlurTimeout.current) {
                              clearTimeout(nameBlurTimeout.current);
                              nameBlurTimeout.current = null;
                            }
                            setName(item);
                            setIsNameFocused(false);
                            setNameError(false);
                            setSuccess(false);
                          }}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                {/* Телефон */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/35 text-[11px] tracking-widest uppercase">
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
                      setSuccess(false);
                      setPhoneError(false);
                    }}
                    onFocus={() => {
                      if (phoneDigits.length === 0) setPhoneDigits("7");
                    }}
                    placeholder="+7 (___) ___-__-__"
                    className={inputClassName}
                  />
                  {phoneError ? (
                    <p className="text-red-400/90 text-[0.8rem] leading-snug">
                      Введите номер телефона полностью
                    </p>
                  ) : null}
                </div>

                {/* Комментарий */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/35 text-[11px] tracking-widest uppercase">
                    Комментарий к проекту
                  </label>
                  <textarea
                    name="comment"
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value);
                      setSuccess(false);
                    }}
                    placeholder="Кратко опишите объект или задачу"
                    rows={4}
                    className={`
                      ${inputClassName}
                      resize-none
                    `}
                  />
                </div>

                {/* Кнопка */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="
                    mt-1 w-full bg-[#E60000] hover:bg-[#c40000]
                    hover:shadow-[0_0_28px_rgba(230,0,0,0.30)]
                    text-white font-bold text-[14px]
                    py-4 rounded-lg
                    active:scale-[0.99] transition-all duration-200
                    disabled:opacity-70 disabled:pointer-events-none
                  "
                >
                  {buttonLabel}
                </button>

                {success ? (
                  <p className="text-[#51b807] text-[0.85rem] text-center leading-relaxed">
                    Спасибо! Мы свяжемся с вами в ближайшее время.
                  </p>
                ) : null}

                {error ? (
                  <p className="text-red-400/90 text-[0.85rem] text-center leading-relaxed">
                    Не удалось отправить заявку. Попробуйте позвонить нам.
                  </p>
                ) : null}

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
