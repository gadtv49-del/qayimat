import { NextRequest, NextResponse } from "next/server";

const FALLBACK_BOT_TOKEN = "YOUR_TELEGRAM_BOT_TOKEN_HERE";
const FALLBACK_CHAT_ID = "8565175339";

export async function POST(req: NextRequest) {
  try {
    const token =
      process.env.TELEGRAM_BOT_TOKEN?.trim() ||
      (FALLBACK_BOT_TOKEN !== "YOUR_TELEGRAM_BOT_TOKEN_HERE"
        ? FALLBACK_BOT_TOKEN.trim()
        : "");
    const chatId =
      process.env.TELEGRAM_CHAT_ID?.trim() || FALLBACK_CHAT_ID;

    if (!token || !chatId) {
      return NextResponse.json(
        { ok: false, error: "Missing Telegram bot token or chat ID" },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const path = typeof body.path === "string" && body.path ? body.path : "/";
    const referrer =
      typeof body.referrer === "string" && body.referrer.trim()
        ? body.referrer.trim()
        : "مباشر";

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "غير معروف";
    const country = req.headers.get("x-vercel-ip-country") || "غير معروف";
    const city = req.headers.get("x-vercel-ip-city") || "غير معروف";
    const userAgent = req.headers.get("user-agent") || "غير معروف";
    const time = new Date().toLocaleString("ar-EG", {
      timeZone: "Africa/Cairo",
    });

    const text = [
      "🔔 زائر جديد على موقع قائمة التغيير والتطوير (قائمتي)",
      `🌐 الرابط: qayimat.vercel.app${path}`,
      `📍 الموقع: ${city} - ${country}`,
      `🔗 المصدر: ${referrer}`,
      `💻 الجهاز/المتصفح: ${userAgent}`,
      `🌍 IP: ${ip}`,
      `🕒 الوقت: ${time}`,
    ].join("\n");

    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    );

    if (!tgRes.ok) {
      const errText = await tgRes.text();
      return NextResponse.json({ ok: false, error: errText }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to send notification" },
      { status: 500 }
    );
  }
}
