import { NextResponse } from "next/server";

type Body = {
  name?: unknown;
  phone?: unknown;
  comment?: unknown;
};

function escapeTelegramHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name =
    typeof body.name === "string" ? body.name.trim() : "";
  const phone =
    typeof body.phone === "string" ? body.phone.trim() : "";
  const comment =
    typeof body.comment === "string" ? body.comment.trim() : "";

  if (!name || !phone) {
    return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { error: "Telegram env variables are not configured" },
      { status: 500 },
    );
  }

  const commentLine =
    comment.length > 0 ? escapeTelegramHtml(comment) : "—";
  const dateStr = new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date());

  const message = [
    "Новая заявка с сайта СТРОЙ ТЕХНОЛОГИЯ",
    "",
    `Имя: ${escapeTelegramHtml(name)}`,
    `Телефон: ${escapeTelegramHtml(phone)}`,
    `Комментарий: ${commentLine}`,
    "",
    "Страница: сайт",
    `Дата: ${escapeTelegramHtml(dateStr)}`,
  ].join("\n");

  let telegramResponse: Response;
  try {
    telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to reach Telegram" },
      { status: 500 },
    );
  }

  if (!telegramResponse.ok) {
    return NextResponse.json(
      { error: "Telegram request failed" },
      { status: 500 },
    );
  }

  let telegramPayload: unknown;
  try {
    telegramPayload = await telegramResponse.json();
  } catch {
    return NextResponse.json(
      { error: "Telegram response was not valid JSON" },
      { status: 500 },
    );
  }

  if (
    typeof telegramPayload !== "object" ||
    telegramPayload === null ||
    !("ok" in telegramPayload) ||
    (telegramPayload as { ok?: unknown }).ok !== true
  ) {
    return NextResponse.json(
      { error: "Telegram API returned an error" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
