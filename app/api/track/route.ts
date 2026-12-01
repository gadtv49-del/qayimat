import { NextResponse } from "next/server";

const DEDUP_WINDOW_MS = 15_000;
const recentVisits = new Map<string, number>();

function cleanupOldVisits(now: number) {
  if (recentVisits.size < 200) return;
  for (const [key, timestamp] of recentVisits.entries()) {
    if (now - timestamp > DEDUP_WINDOW_MS * 2) {
      recentVisits.delete(key);
    }
  }
}

function formatDevice(ua: string): string {
  const lower = ua.toLowerCase();

  let os = "جهاز آخر";
  if (lower.includes("android")) {
    const match = ua.match(/Android\s+([\d.]+)/i);
    os = match ? `Android ${match[1]}` : "Android";
  } else if (lower.includes("iphone")) {
    os = "iPhone";
  } else if (lower.includes("ipad")) {
    os = "iPad";
  } else if (lower.includes("windows")) {
    os = "Windows";
  } else if (lower.includes("mac os") || lower.includes("macintosh")) {
    os = "macOS";
  } else if (lower.includes("linux")) {
    os = "Linux";
  }

  let browser = "متصفح آخر";
  if (lower.includes("edg/")) {
    browser = "Edge";
  } else if (lower.includes("opr/") || lower.includes("opera")) {
    browser = "Opera";
  } else if (lower.includes("firefox") || lower.includes("fxios")) {
    browser = "Firefox";
  } else if (lower.includes("crios") || lower.includes("chrome")) {
    browser = "Chrome";
  } else if (lower.includes("safari")) {
    browser = "Safari";
  }

  return `${os} • ${browser}`;
}

function escapeMarkdown(value: string): string {
  return value.replace(/([_*`\[])/g, "\\$1");
}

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
    const path =
      typeof body.path === "string" && body.path.trim()
        ? body.path.trim()
        : "/";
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

    const now = Date.now();
    cleanupOldVisits(now);
    const dedupKey = `${ip}|${path}`;
    const lastSeen = recentVisits.get(dedupKey);

    if (lastSeen && now - lastSeen < DEDUP_WINDOW_MS) {
      return NextResponse.json({ ok: true, deduplicated: true });
    }
    recentVisits.set(dedupKey, now);

    const timeEgypt = new Date().toLocaleString("ar-EG", {
      timeZone: "Africa/Cairo",
    });

    const locationText = city ? `${city} - ${country}` : country;
    const shortDevice = formatDevice(userAgent);

    const text = [
      "🔔 *زيارة جديدة على موقع قائمة*",
      `📄 *الصفحة:* \`${escapeMarkdown(path)}\``,
      `🕒 *الوقت:* ${escapeMarkdown(timeEgypt)}`,
      `🌍 *الموقع:* ${escapeMarkdown(locationText)}`,
      `🔗 *المصدر:* ${escapeMarkdown(referrer)}`,
      `🌐 *IP:* \`${escapeMarkdown(ip)}\``,
      `📱 *الجهاز:* ${escapeMarkdown(shortDevice)}`,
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
          disable_web_page_preview: true,
        }),
      }
    );

    const telegramData = await telegramRes.json().catch(() => null);

    if (!telegramRes.ok || !telegramData?.ok) {
      console.error("Telegram API error:", telegramData);
      return NextResponse.json(
        {
          ok: false,
          error: "Telegram API rejected message",
          details: telegramData,
        },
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
