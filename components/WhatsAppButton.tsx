"use client";

export default function WhatsAppButton() {
  const phoneNumber = "201005111050";
  const message = encodeURIComponent(
    "مرحباً بقائمة اعضاء التغيير والتطوير، أود الاستفسار عن..."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg"
    >
      <span>تواصل واتساب</span>
    </a>
  );
}
