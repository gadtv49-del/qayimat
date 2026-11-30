import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID");
      return NextResponse.json(
        { ok: false, error: "Missing Telegram environment variables" },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const path = typeof body.path === "string" && body.path.trim() ? body.path.trim() : "/";
    const referrer =
      typeof body.referrer === "string" && body.referrer.trim()
        ? body.referrer.trim()
        : req.headers.get("referer") || "مباشر";
    const userAgent = req.headers.get("user-agent") || "غير معروف";
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "غير معروف";
    const country = req.headers.get("x-vercel-ip-country") || "غير محدد";
    const city = req.headers.get("x-vercel-ip-city") || "";

    const timeEgypt = new Date().toLocaleString("ar-EG", {
      timeZone: "Africa/Cairo",
    });

    const text = [
      "🔔 *زيارة جديدة على موقع قائمة*",
      `📄 *الصفحة:* \`${path}\``,
      `🕒 *الوقت:* ${timeEgypt}`,
      `🌍 *الموقع:* ${city ? `${city} - ` : ""}${country}`,
      `🔗 *المصدر:* ${referrer}`,
      `🌐 *IP:* \`${ip}\``,
      `📱 *الجهاز:* ${userAgent.slice(0, 120)}`,
    ].join("\n");

    const telegramRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "Markdown",
        }),
      }
    );

    const telegramData = await telegramRes.json().catch(() => null);

    if (!telegramRes.ok || !telegramData?.ok) {
      console.error("Telegram API error:", telegramData);
      return NextResponse.json(
        { ok: false, error: "Telegram API rejected message", details: telegramData },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error in /api/track:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
