'use client'

import { useEffect, useState, type FormEvent, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowLeft, Download, Menu, Moon, Search, Send, ShieldCheck, Sparkles, Sun, Zap, X } from 'lucide-react'
import { electionProgram } from './program-data'
import { ProgramSection } from './program-section'
import { MemberFeedback } from './member-feedback'
import { CandidateContactSection } from './candidate-contact-section'
import { CommitteesSection } from './committees-section'
import ElectionCountdown from './ElectionCountdown'
import MembersDatabaseSection from './members-database'
import MyBookingsSection from './my-bookings-section'
import { committees } from '@/lib/committees'
import type { CandidateSummary, PublicSubmission } from '@/lib/submission-types'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20261113-WA0094-cI1T7SN28xna7B1I8xYzM2KAmUm1Rx.jpg'
const groupUrl = '/group-new.png'
const TELEGRAM_BOT_URL = 'https://t.me/ahmed_gad_alerts_bot'
const TELEGRAM_BOT_TOKEN = '9261434783:AAFGwKthUKuZTxtre-QNN7Fz4aHMh31-aKA'
const TELEGRAM_GROUP_CHAT_ID = '-5543863788'

async function notifyTelegramGroupOnVisit() {
  try {
    if (typeof window === 'undefined') return
    const sessionKey = 'telegram_visit_notified_session'
    if (window.sessionStorage.getItem(sessionKey)) return
    window.sessionStorage.setItem(sessionKey, '1')

    const nowText = new Date().toLocaleString('ar-EG', {
      dateStyle: 'full',
      timeStyle: 'short',
    })
    const pagePath = window.location.pathname || '/'
    const referrerText = document.referrer ? document.referrer : 'زيارة مباشرة'

    const message = [
      '🔔 *زيارة جديدة لموقع قائمة التغيير والتطوير*',
      '🏛️ *نادي الإعلاميين الرياضي — ٦ أكتوبر*',
      `📄 *الصفحة:* \`${pagePath}\``,
      `🔗 *المصدر:* ${referrerText}`,
      `🕒 *الوقت:* ${nowText}`,
    ].join('\n')

    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_GROUP_CHAT_ID,
        text: message,
        parse_mode: 'Markdown',
      }),
      keepalive: true,
    })
  } catch (error) {
    console.error('Failed to send Telegram visitor alert:', error)
  }
}

const extraAxisTopics: Record<string, string[]> = {
  'التكنولوجيا والذكاء الاصطناعي والأمن السيبراني': [
    'منصة إلكترونية موحدة للنادي فيها: عضويات رقمية، حجز الملاعب والقاعات أونلاين، بوابة دفع إلكتروني',
    'نظام أمن سيبراني لحماية بيانات الأعضاء وقواعد البيانات',
    'تطبيق موبايل للنادي يسهل كل الخدمات دي',
  ],
  'الشباب والتدريب الإعلامي والمهني': [
    'منصة تدريب إلكتروني (e-learning) للشباب على المهارات الإعلامية',
    'جدولة ورش العمل والتدريبات عبر الموقع',
  ],
  'الأسرة والطفل والمرأة': [
    'نظام حجز لأنشطة الأطفال والأسرة (مسابح، ألعاب، فعاليات)',
    'إشعارات مخصصة للأمهات/الأسر بمواعيد الأنشطة',
  ],
  'رعاية كبار السن وذوي الهمم': [
    'واجهة سهلة الاستخدام (accessibility) للمسنين وذوي الهمم على الموقع',
    'خدمة حجز بمساعدة هاتفية/واتساب لمن لا يستخدمون التطبيق',
  ],
  'الاستدامة الثقافية والبيئة': [
    'أرشيف رقمي للفعاليات الثقافية والمبادرات البيئية (معرض صور/فيديو)',
  ],
  'الشراكات والتسويق والاستدامة المالية': [
    'بوابة للشراكات (عرض عروض الرعاة والشركاء)',
    'نظام تسويق رقمي (سوشيال ميديا متكامل مع الموقع)',
  ],
  'آليات المتابعة والقياس': [
    'لوحة تحكم (dashboard) لقياس أداء الأنشطة ورضا الأعضاء (استبيانات إلكترونية)',
    'تقارير شفافة دورية تُنشر على الموقع',
  ],
}

const getExtraTopicsForAxis = (axisTitle: string) => {
  const matchedKey = Object.keys(extraAxisTopics).find((key) => axisTitle.includes(key))
  return matchedKey ? extraAxisTopics[matchedKey] : []
}

const searchIndex = [
  { title: 'الرئيسية', detail: 'قائمة التغيير والتطوير — معاً... لنادٍ أقوى', href: '#home' },
  { title: 'الرؤية والرسالة', detail: 'نادٍ أقوى بكل أعضائه. بيئة متطورة وآمنة، تجربة تليق بالأعضاء، فرص المشاركة والإنجاز لكل الأجيال. نعمل بروح الفريق ونضع احتياجات الأعضاء في المقدمة.', href: '#vision' },
  { title: 'البرنامج الانتخابي', detail: 'الخدمات اليومية والرياضة والحوكمة وصوت العضو والأسرة والتطوير. النظافة والصيانة والمرافق والاستجابة لملاحظات الأعضاء، الفرق والأكاديميات والناشئين، الرقابة المالية وترشيد الإنفاق، المقترحات والشكاوى، الأسرة والمرأة والطفل وكبار السن وذوي الهمم وتنمية موارد النادي وبطاقة العضوية الرقمية.', href: '#program' },
  { title: 'منظومة حجوزاتي', detail: 'منظومة حجوزاتي التفاعلية للأعضاء: مواعيد الألعاب الرياضية وحمامات السباحة والكافتيريات مع إثبات العضوية بالبريد الإلكتروني وصورة كارنيه العضوية.', href: '#my-bookings' },
  { title: 'الجولة الانتخابية', detail: 'الحوار المباشر وأولويات الأعضاء وخطة التغيير والتطوير. نلتقي بكم ونسمع منكم ونتعرف على الأسئلة والاحتياجات.', href: '#tour' },
  { title: 'تواصل مع مرشحك', detail: 'تعرّف على أعضاء القائمة التسعة ووجّه سؤالك أو مقترحك إلى مرشح بعينه أو إلى القائمة عموماً.', href: '#candidate-contact' },
  { title: 'مقترحات للتطوير', detail: 'شارك فكرة أو طلباً مع إحدى اللجان، وتابع الحالة ورد القائمة عبر الموقع أو واتساب.', href: '#suggestions' },
  { title: 'طلبات الأعضاء', detail: 'متابعة حالة الطلبات وردود القائمة بعد مراجعتها.', href: '#requests' },
  { title: 'قاعدة بيانات أعضاء', detail: 'قاعدة بيانات أعضاء النادي وقطاعات الهيئة الوطنية للإعلام بدءاً من قطاع التليفزيون، وتشمل البطاقة العضوية الرقمية.', href: '#members-database' },
  { title: 'تواصل معنا', detail: 'التواصل مع قائمة التغيير والتطوير وصوتك مهم ومشاركتك تصنع الفرق.', href: '#contact' },
  ...committees.map((title) => ({ title, detail: 'لجان مشاركة الأعضاء', href: '#committees' })),
  ...electionProgram.map((axis) => {
    const extraTopics = getExtraTopicsForAxis(axis.title)
    return {
      title: `${axis.number} · ${axis.title}`,
      detail: `${axis.summary}. ${axis.goal} ${axis.bullets.join(' ')} ${extraTopics.join(' ')}`.trim(),
      href: `#program-${axis.number}`,
    }
  }),
]
const normalizeSearchText = (value: string) => value.toLocaleLowerCase('ar').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').trim()
const navItems = [
  ['الرئيسية', '#home'],
  ['وصول سريع', '#quick-access'],
  ['الرؤية والرسالة', '#vision'],
  ['البرنامج الانتخابي', '#program'],
  ['منظومة حجوزاتي', '#my-bookings'],
  ['الجولات الانتخابية', '#tour'],
  ['تواصل مع مرشحك', '#candidate-contact'],
  ['مقترحات الأعضاء لتطوير النادي', '#suggestions'],
  ['طلبات الأعضاء', '#requests'],
  ['لجان الأعضاء', '#committees'],
  ['قاعدة بيانات أعضاء', '#members-database'],
  ['لوحة القائمة للمراجعة والرد', '/candidate/sign-in'],
  ['تواصل معنا', '#contact'],
]
const quickAccessItems = [
  ['البرنامج الانتخابي', '#program'],
  ['منظومة حجوزاتي', '#my-bookings'],
  ['تواصل مع مرشحك', '#candidate-contact'],
  ['مقترحات الأعضاء', '#suggestions'],
  ['قاعدة بيانات الأعضاء', '#members-database'],
  ['تواصل معنا', '#contact'],
] as const

export default function SiteHome({ initialSubmissions, candidates }: { initialSubmissions: PublicSubmission[]; candidates: CandidateSummary[] }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [installNotice, setInstallNotice] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    notifyTelegramGroupOnVisit()

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch((error) => {
        console.error('Service worker registration failed:', error)
      })
    }

    const checkStandalone = () => {
      const standaloneMatch = window.matchMedia('(display-mode: standalone)').matches
      const iosStandalone = Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone)
      if (standaloneMatch || iosStandalone) {
        setIsInstalled(true)
        setDeferredPrompt(null)
      }
    }

    checkStandalone()

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setDeferredPrompt(event as BeforeInstallPromptEvent)
    }

    const handleAppInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      setInstallNotice('تم تثبيت التطبيق بنجاح على جهازك.')
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  async function handleInstallClick() {
    if (isInstalled) {
      setInstallNotice('التطبيق مثبت بالفعل على جهازك.')
      return
    }

    if (deferredPrompt) {
      await deferredPrompt.prompt()
      const choice = await deferredPrompt.userChoice
      if (choice.outcome === 'accepted') {
        setInstallNotice('جاري تثبيت التطبيق على جهازك...')
      }
      setDeferredPrompt(null)
      return
    }

    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent)
    if (isIos) {
      setInstallNotice('لتثبيت التطبيق على آيفون: اضغط زر المشاركة (Share) في المتصفح ثم اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).')
    } else {
      setInstallNotice('لتثبيت التطبيق: افتح قائمة المتصفح (⋮) واختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".')
    }
  }

  const searchResults = searchQuery.trim()
    ? searchIndex.filter((item) => normalizeSearchText(`${item.title} ${item.detail}`).includes(normalizeSearchText(searchQuery)))
    : []

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (searchResults[0]) {
      window.location.hash = searchResults[0].href
      setSearchOpen(false)
    }
  }

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setSearchQuery('')
      setSearchOpen(false)
    }
  }

  return (
    <main dir="rtl" lang="ar" className={darkMode ? 'theme-dark' : undefined}>
      <style>{`
        .topline,
        .theme-dark .topline {
          height: auto !important;
          min-height: 76px !important;
          max-height: none !important;
          overflow: visible !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 8px !important;
          padding: 12px 16px !important;
          background-color: #0f233c !important;
          color: #ffffff !important;
          opacity: 1 !important;
          position: relative !important;
          z-index: 20 !important;
        }
        .topline-center {
          font-size: 1.24rem !important;
          font-weight: 800 !important;
          color: #f3d078 !important;
          background-color: rgba(243, 208, 120, 0.16) !important;
          border: 1.5px solid rgba(243, 208, 120, 0.55) !important;
          border-radius: 999px !important;
          padding: 5px 20px !important;
          line-height: 1.45 !important;
          text-align: center !important;
          opacity: 1 !important;
        }
        .topline-sub {
          width: 100% !important;
          max-width: 1120px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          flex-wrap: nowrap !important;
          gap: 8px 12px !important;
          opacity: 1 !important;
        }
        .topline-club {
          font-size: 0.9rem !important;
          font-weight: 700 !important;
          color: #ffffff !important;
          line-height: 1.35 !important;
          letter-spacing: -0.02em !important;
          white-space: nowrap !important;
          flex-shrink: 1 !important;
          min-width: 0 !important;
          opacity: 1 !important;
        }
        .topline-slogan {
          font-size: 0.96rem !important;
          font-weight: 700 !important;
          color: #f3d078 !important;
          line-height: 1.35 !important;
          white-space: nowrap !important;
          flex-shrink: 0 !important;
          opacity: 1 !important;
        }
        .quick-access-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background-color: #f8fafc;
          border-bottom: 1px solid rgba(15, 35, 60, 0.12);
          overflow-x: auto;
          scrollbar-width: none;
          scroll-margin-top: 24px;
        }
        .quick-access-bar::-webkit-scrollbar {
          display: none;
        }
        .theme-dark .quick-access-bar {
          background-color: #132337;
          border-bottom-color: rgba(243, 208, 120, 0.2);
        }
        .quick-access-label {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
          font-size: 0.82rem;
          font-weight: 800;
          color: #0f233c;
          background-color: #f3d078;
          padding: 4px 11px;
          border-radius: 999px;
        }
        .quick-access-links {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: nowrap;
        }
        .quick-access-link {
          flex-shrink: 0;
          font-size: 0.84rem;
          font-weight: 700;
          text-decoration: none;
          color: #0f233c;
          background-color: #ffffff;
          border: 1px solid rgba(15, 35, 60, 0.18);
          padding: 5px 12px;
          border-radius: 999px;
          white-space: nowrap;
          transition: all 0.18s ease;
        }
        .quick-access-link:hover {
          background-color: #0f233c;
          color: #f3d078;
          border-color: #0f233c;
        }
        .theme-dark .quick-access-link {
          background-color: #1b304b;
          color: #f8fafc;
          border-color: rgba(243, 208, 120, 0.28);
        }
        .theme-dark .quick-access-link:hover {
          background-color: #f3d078;
          color: #0f233c;
        }
        .telegram-bot-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          font-size: 0.84rem;
          font-weight: 800;
          text-decoration: none;
          color: #ffffff;
          background-color: #229ED9;
          border: 1px solid #1b8ac7;
          padding: 5px 13px;
          border-radius: 999px;
          white-space: nowrap;
          transition: all 0.18s ease;
        }
        .telegram-bot-btn:hover {
          background-color: #1b8ac7;
          color: #ffffff;
          border-color: #1573a8;
        }
        .pwa-install-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          font-size: 0.84rem;
          font-weight: 800;
          color: #0f233c;
          background-color: #f3d078;
          border: 1px solid rgba(15, 35, 60, 0.22);
          padding: 5px 13px;
          border-radius: 999px;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .pwa-install-btn:hover {
          background-color: #0f233c;
          color: #f3d078;
          border-color: #0f233c;
        }
        .pwa-install-notice {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 16px;
          background-color: #0f233c;
          color: #ffffff;
          border-bottom: 1px solid rgba(243, 208, 120, 0.35);
          font-size: 0.88rem;
          line-height: 1.5;
        }
        .pwa-install-notice button {
          flex-shrink: 0;
          background: transparent;
          color: #f3d078;
          border: 1px solid rgba(243, 208, 120, 0.5);
          border-radius: 999px;
          padding: 3px 10px;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
        }
      `}</style>
      <div className="topline">
        <span className="topline-center">قائمة التغيير والتطوير</span>
        <div className="topline-sub">
          <span className="topline-club">نادي الإعلاميين الرياضي — ٦ أكتوبر</span>
          <span className="topline-slogan">معاً... لنادٍ أقوى</span>
        </div>
      </div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="قائمة التغيير والتطوير - الرئيسية"><img src={logoUrl} alt="شعار قائمة التغيير والتطوير ونادي الإعلاميين الرياضي" /></a>
        <button className="theme-toggle" type="button" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'} title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}>{darkMode ? <Sun size={19} /> : <Moon size={19} />}<span>{darkMode ? 'نهاري' : 'ليلي'}</span></button>
        <button className="menu-toggle" aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="القائمة الرئيسية">
          {navItems.map(([label, href], index) => <a key={href} className={index === 0 ? 'nav-home' : ''} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
      </header>
      <div className="quick-access-bar" id="quick-access" role="navigation" aria-label="وصول سريع">
        <span className="quick-access-label">
          <Zap size={14} aria-hidden="true" />
          وصول سريع
        </span>
        <div className="quick-access-links">
          {quickAccessItems.map(([label, href]) => (
            <a key={href} href={href} className="quick-access-link">
              {label}
            </a>
          ))}
          <a
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="telegram-bot-btn"
            aria-label="بوت التليجرام"
          >
            <Send size={14} aria-hidden="true" />
            <span>بوت التليجرام</span>
          </a>
          <button type="button" onClick={handleInstallClick} className="pwa-install-btn" aria-label="تثبيت التطبيق">
            <Download size={14} aria-hidden="true" />
            <span>{isInstalled ? 'التطبيق مثبت' : 'تثبيت التطبيق'}</span>
          </button>
        </div>
      </div>
      {installNotice && (
        <div className="pwa-install-notice" role="status" aria-live="polite">
          <span>{installNotice}</span>
          <button type="button" onClick={() => setInstallNotice(null)}>إغلاق</button>
        </div>
      )}
      <div className="search-ribbon">
        <form className="site-search" role="search" onSubmit={submitSearch}>
          <Search className="search-icon" size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="site-search-input">ابحث في الموقع والأقسام واللجان</label>
          <input id="site-search-input" type="search" value={searchQuery} onChange={(event) => { setSearchQuery(event.target.value); setSearchOpen(true) }} onFocus={() => setSearchOpen(true)} onKeyDown={handleSearchKeyDown} placeholder="ابحث في الأقسام واللجان الـ ١٩..." autoComplete="off" aria-controls="site-search-results" aria-expanded={searchOpen && searchQuery.trim().length > 0} />
          <button type="submit" aria-label="بحث في الموقع">ابحث <Search size={17} /></button>
          {searchOpen && searchQuery.trim() && <div className="search-results" id="site-search-results" role="listbox" aria-label="نتائج البحث">{searchResults.length ? <><p className="search-results-heading">نتائج البحث · {searchResults.length.toLocaleString('ar-EG')}</p>{searchResults.slice(0, 8).map((item) => <a href={item.href} role="option" aria-selected="false" key={item.title} onClick={() => { setSearchOpen(false); setSearchQuery('') }}><span>{item.title}</span><small>{item.detail}</small><ArrowLeft size={15} /></a>)}</> : <p className="search-no-results">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}</div>}
        </form>
      </div>

      <ElectionCountdown />

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> قائمة التغيير والتطوير <span className="eyebrow-line" /></div>
          <p className="hero-intro">نادي الإعلاميين الرياضي · ٦ أكتوبر</p>
          <h1>معاً...<br /><span>لنادٍ أقوى</span></h1>
          <p className="hero-slogan">خدمة تليق بالأعضاء...<br />وتطوير يليق بالنادي</p>
          <p className="hero-desc">نؤمن أن النادي القوي يبدأ بعضوٍ شريك، وإدارةٍ تسمع، وخطةٍ تعمل من أجل الجميع.</p>
          <div className="hero-actions"><a href="#program" className="button button-gold">اكتشف البرنامج <ArrowLeft size={18} /></a><a href="#suggestions" className="text-link">شاركنا فكرتك <ArrowDown size={16} /></a><a href="/candidate/sign-in" className="text-link">دخول أعضاء القائمة <ShieldCheck size={16} /></a></div>
          <div className="hero-stats"><div><strong>١٩</strong><span>لجنة لمشاركة الأعضاء</span></div><i /><div><strong>صوتك</strong><span>يصنع فرقاً</span></div></div>
        </div>
        <div className="hero-art">
          <div className="gold-orbit orbit-one" /><div className="gold-orbit orbit-two" />
          <div className="logo-frame"><img src={logoUrl} alt="شعار نادي الإعلاميين الرياضي كاملاً" /></div>
          <div className="art-caption"><span>معاً</span><b>نحو مستقبل أقوى</b></div>
        </div>
        <a className="scroll-cue" href="#vision"><span>اكتشف رؤيتنا</span><ArrowDown size={15} /></a>
      </section>

      <section className="quick-band" aria-label="قيم القائمة"><div><span>١</span> العضو شريك في القرار</div><div><span>٢</span> تطوير بخطة قابلة للقياس</div><div><span>٣</span> خدمة تليق بأسرة النادي</div></section>

      <section className="section vision-section" id="vision">
        <div className="section-heading"><div><span className="kicker">ما نؤمن به</span><h2>رؤية تبدأ منكم،<br /><em>وتكبر معاً.</em></h2></div><p>النادي ليس مكاناً للرياضة فقط؛ إنه مجتمع يجمعنا. نعمل على أن تكون خدماته أقرب، وقراراته أوضح، وفرص المشاركة فيه أوسع.</p></div>
        <div className="vision-grid"><article className="vision-card vision-primary"><span className="card-index">01 / الرؤية</span><Sparkles /><h3>نادٍ أقوى بكل أعضائه</h3><p>أن يكون نادي الإعلاميين الرياضي بيئة متطورة وآمنة، تقدم تجربة تليق بأعضائها وتفتح المجال لكل الأجيال للمشاركة والإنجاز.</p></article><article className="vision-card"><span className="card-index">02 / الرسالة</span><ShieldCheck /><h3>خدمة تليق بالأعضاء...<br />وتطوير يليق بالنادي</h3><p>نعمل بروح الفريق، ونضع احتياجات الأعضاء في مقدمة الأولويات، ونحوّل الأفكار إلى مبادرات واقعية يلمس أثرها الجميع.</p></article></div>
      </section>

      <ProgramSection />

      <MyBookingsSection />

      <CommitteesSection />

      <MembersDatabaseSection />

      <section className="tour-section" id="tour">
        <div className="tour-image"><img src={groupUrl} alt="الصورة الكاملة لقائمة التغيير والتطوير وشعارها وأعضاء القائمة" /></div>
        <div className="tour-copy"><span className="kicker">على أرض النادي</span><h2>نلتقي بكم،<br /><em>ونسمع منكم.</em></h2><p>الجولة الانتخابية فرصة للحوار المباشر، والتعرف على أولويات الأعضاء، والإجابة عن أسئلتكم حول خطة التغيير والتطوير.</p><a className="button button-light" href="#contact">تواصل معنا <ArrowLeft size={17} /></a></div>
      </section>

      <CandidateContactSection candidates={candidates} initialSubmissions={initialSubmissions} />

      <MemberFeedback committees={committees} initialSubmissions={initialSubmissions} candidates={candidates} />

      <footer className="site-footer"><a href="#home" className="footer-brand"><img src={logoUrl} alt="شعار قائمة التغيير والتطوير" /><span>قائمة التغيير والتطوير<small>نادي الإعلاميين الرياضي · ٦ أكتوبر</small></span></a><p>خدمة تليق بالأعضاء... وتطوير يليق بالنادي</p><a href="#home" className="back-top">العودة للأعلى ↑</a></footer>
    </main>
  )
}
