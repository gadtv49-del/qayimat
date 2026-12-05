'use client'

import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowLeft, Check, Copy, IdCard, Menu, Moon, Phone, Plus, Printer, QrCode, ScanLine, Search, ShieldCheck, Sparkles, Sun, Trash2, Users, Zap, X } from 'lucide-react'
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

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20261113-WA0094-cI1T7SN28xna7B1I8xYzM2KAmUm1Rx.jpg'
const groupUrl = '/group-new.png'

type FamilyMemberCard = {
  id: string
  name: string
  relation: string
  memberNumber: string
  image: string
  phone?: string
}

type DigitalMemberCard = {
  id: string
  memberNumber: string
  fullName: string
  nickname?: string
  name: string
  role: string
  sector: string
  status: string
  image: string
  defaultPhone?: string
  family?: FamilyMemberCard[]
}

const slateMembers: DigitalMemberCard[] = [
  {
    id: 'mohamed-elhoby',
    memberNumber: 'MSC-2026-001',
    fullName: 'محمد الهوبي',
    name: 'محمد الهوبي',
    role: 'رئيس مجلس الإدارة · قائمة التغيير والتطوير',
    sector: 'قطاع الهندسة الإذاعية · نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/mohamed-elhoby.jpg',
    family: [],
  },
  {
    id: 'ahmed-heba',
    memberNumber: 'MSC-2026-002',
    fullName: 'أحمد هيبة',
    name: 'أحمد هيبة',
    role: 'عضو قائمة التغيير والتطوير',
    sector: 'نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/ahmed-heba.jpg',
    family: [],
  },
  {
    id: 'sayed-diab',
    memberNumber: 'MSC-2026-003',
    fullName: 'سيد دياب',
    name: 'سيد دياب',
    role: 'عضو قائمة التغيير والتطوير',
    sector: 'نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/sayed-diab.jpg',
    family: [],
  },
  {
    id: 'ahmed-gad',
    memberNumber: '١٧٧٤٤',
    fullName: 'احمد محمد جاد احمد',
    nickname: 'احمد جاد',
    name: 'أحمد جاد',
    role: 'عضو عامل · قائمة التغيير والتطوير',
    sector: 'قطاع التليفزيون · نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/ahmed-gad.jpg',
    defaultPhone: '',
    family: [],
  },
  {
    id: 'yassin-elfeky',
    memberNumber: 'MSC-2026-005',
    fullName: 'ياسين الفقي',
    name: 'ياسين الفقي',
    role: 'عضو قائمة التغيير والتطوير',
    sector: 'نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/yassin-elfeky.jpg',
    family: [],
  },
  {
    id: 'mohamed-tarek',
    memberNumber: 'MSC-2026-006',
    fullName: 'محمد طارق',
    name: 'محمد طارق',
    role: 'عضو قائمة التغيير والتطوير',
    sector: 'نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/mohamed-tarek.jpg',
    family: [],
  },
  {
    id: 'hossam-samir',
    memberNumber: 'MSC-2026-007',
    fullName: 'حسام سمير',
    name: 'حسام سمير',
    role: 'عضو قائمة التغيير والتطوير',
    sector: 'نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/hossam-samir.jpg',
    family: [],
  },
  {
    id: 'mohamed-farouk',
    memberNumber: 'MSC-2026-008',
    fullName: 'محمد فاروق',
    name: 'محمد فاروق',
    role: 'عضو قائمة التغيير والتطوير',
    sector: 'نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/mohamed-farouk.jpg',
    family: [],
  },
  {
    id: 'hassan-bahy',
    memberNumber: 'MSC-2026-009',
    fullName: 'حسن بهي',
    name: 'حسن بهي',
    role: 'عضو قائمة التغيير والتطوير',
    sector: 'نادي الإعلاميين الرياضي — ٦ أكتوبر',
    status: 'عضوية سارية · عضو عامل',
    image: '/hassan-bahy.jpg',
    family: [],
  },
]

function buildQrMatrix(seed: string, size = 15): boolean[][] {
  let hash = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }

  const matrix: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false))

  const placeFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const rr = top + r
        const cc = left + c
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue
        const onOuter = r === 0 || r === 6 || c === 0 || c === 6
        const onInner = r >= 2 && r <= 4 && c >= 2 && c <= 4
        const isBorder = r === -1 || r === 7 || c === -1 || c === 7
        matrix[rr][cc] = !isBorder && (onOuter || onInner)
      }
    }
  }

  placeFinder(0, 0)
  placeFinder(0, size - 7)
  placeFinder(size - 7, 0)

  let state = hash >>> 0
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTopLeft = r < 8 && c < 8
      const inTopRight = r < 8 && c >= size - 8
      const inBottomLeft = r >= size - 8 && c < 8
      if (inTopLeft || inTopRight || inBottomLeft) continue
      state = (Math.imul(1664525, state) + 1013904223) >>> 0
      matrix[r][c] = ((state >>> 24) & 1) === 1
    }
  }

  return matrix
}

function MemberQrCode({ payload, label }: { payload: string; label: string }) {
  const size = 15
  const matrix = buildQrMatrix(payload, size)

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width="128"
      height="128"
      role="img"
      aria-label={`رمز QR لبطاقة ${label}`}
      className="digital-id-qr-svg"
    >
      <rect width={size} height={size} fill="#ffffff" />
      {matrix.map((row, rIdx) =>
        row.map((cell, cIdx) =>
          cell ? <rect key={`${rIdx}-${cIdx}`} x={cIdx} y={rIdx} width={1} height={1} fill="#0f233c" /> : null,
        ),
      )}
    </svg>
  )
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
  { title: 'بطاقة العضوية الرقمية', detail: 'بطاقة عضوية رقمية تفاعلية (QR Code) لأعضاء قائمة التغيير والتطوير الـ 9 بنادي الإعلاميين الرياضي (٦ أكتوبر).', href: '#digital-id' },
  { title: 'البرنامج الانتخابي', detail: 'الخدمات اليومية والرياضة والحوكمة وصوت العضو والأسرة والتطوير. النظافة والصيانة والمرافق والاستجابة لملاحظات الأعضاء، الفرق والأكاديميات والناشئين، الرقابة المالية وترشيد الإنفاق، المقترحات والشكاوى، الأسرة والمرأة والطفل وكبار السن وذوي الهمم وتنمية موارد النادي وبطاقة العضوية الرقمية.', href: '#program' },
  { title: 'منظومة حجوزاتي', detail: 'منظومة حجوزاتي التفاعلية للأعضاء: مواعيد الألعاب الرياضية وحمامات السباحة والكافتيريات مع إثبات العضوية بالبريد الإلكتروني وصورة كارنيه العضوية.', href: '#my-bookings' },
  { title: 'الجولة الانتخابية', detail: 'الحوار المباشر وأولويات الأعضاء وخطة التغيير والتطوير. نلتقي بكم ونسمع منكم ونتعرف على الأسئلة والاحتياجات.', href: '#tour' },
  { title: 'تواصل مع مرشحك', detail: 'تعرّف على أعضاء القائمة التسعة ووجّه سؤالك أو مقترحك إلى مرشح بعينه أو إلى القائمة عموماً.', href: '#candidate-contact' },
  { title: 'مقترحات للتطوير', detail: 'شارك فكرة أو طلباً مع إحدى اللجان، وتابع الحالة ورد القائمة عبر الموقع أو واتساب.', href: '#suggestions' },
  { title: 'طلبات الأعضاء', detail: 'متابعة حالة الطلبات وردود القائمة بعد مراجعتها.', href: '#requests' },
  { title: 'قاعدة بيانات أعضاء', detail: 'قاعدة بيانات أعضاء النادي وقطاعات الهيئة الوطنية للإعلام بدءاً من قطاع التليفزيون.', href: '#members-database' },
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
  ['بطاقة العضوية الرقمية', '#digital-id'],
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
  ['بطاقة العضوية الرقمية', '#digital-id'],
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
  const [selectedMemberId, setSelectedMemberId] = useState<string>('ahmed-gad')
  const [copiedCard, setCopiedCard] = useState(false)
  const [scanOpen, setScanOpen] = useState(false)

  const [memberPhones, setMemberPhones] = useState<Record<string, string>>({
    'ahmed-gad': '',
  })
  const [familyByMember, setFamilyByMember] = useState<Record<string, FamilyMemberCard[]>>({})
  const [familyName, setFamilyName] = useState('')
  const [familyRelation, setFamilyRelation] = useState('زوجة')
  const [familyMemberNumber, setFamilyMemberNumber] = useState('')
  const [familyImage, setFamilyImage] = useState('')
  const [familyPhone, setFamilyPhone] = useState('')

  const activeMember = slateMembers.find((m) => m.id === selectedMemberId) ?? slateMembers[0]
  const currentPhone = (memberPhones[activeMember.id] ?? activeMember.defaultPhone ?? '').trim()
  const currentFamily = familyByMember[activeMember.id] ?? activeMember.family ?? []

  const familyQrSummary = currentFamily
    .map((f) => `${f.name} (${f.relation}) #${f.memberNumber || '-'}${f.phone ? ` [ت:${f.phone}]` : ''}`)
    .join(' | ')

  const qrPayload = [
    'QAYIMAT_CARD',
    `NAME:${activeMember.fullName}`,
    `SECTOR:${activeMember.sector}`,
    `MEMBER_NO:${activeMember.memberNumber}`,
    `STATUS:${activeMember.status}`,
    ...(currentPhone ? [`PHONE:${currentPhone}`] : []),
    `FAMILY_COUNT:${currentFamily.length}`,
    ...(familyQrSummary ? [`FAMILY:${familyQrSummary}`] : []),
  ].join(' || ')

  function handleAddFamilyMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!familyName.trim()) return
    const newEntry: FamilyMemberCard = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: familyName.trim(),
      relation: familyRelation.trim() || 'فرد أسرة',
      memberNumber: familyMemberNumber.trim() || 'غير محدد',
      image: familyImage.trim() || logoUrl,
      phone: familyPhone.trim() || undefined,
    }
    setFamilyByMember((prev) => ({
      ...prev,
      [activeMember.id]: [...(prev[activeMember.id] ?? activeMember.family ?? []), newEntry],
    }))
    setFamilyName('')
    setFamilyMemberNumber('')
    setFamilyImage('')
    setFamilyPhone('')
  }

  function handleRemoveFamilyMember(entryId: string) {
    setFamilyByMember((prev) => ({
      ...prev,
      [activeMember.id]: (prev[activeMember.id] ?? activeMember.family ?? []).filter((item) => item.id !== entryId),
    }))
  }

  function handleCopyCardInfo() {
    const familyLines = currentFamily.length
      ? `\nبيانات الأسرة (${currentFamily.length}):\n` +
        currentFamily
          .map(
            (f, idx) =>
              `${idx + 1}. ${f.name} (${f.relation}) — رقم العضوية: ${f.memberNumber}${f.phone ? ` — تليفون (اختياري): ${f.phone}` : ''}`,
          )
          .join('\n')
      : '\nبيانات الأسرة: لا يوجد أفراد مضافون حالياً'

    const text = [
      'بطاقة عضوية رقمية — قائمة التغيير والتطوير',
      `الاسم: ${activeMember.fullName}${activeMember.nickname ? ` (${activeMember.nickname})` : ''}`,
      `القطاع: ${activeMember.sector}`,
      `رقم العضوية: ${activeMember.memberNumber}`,
      `الحالة: ${activeMember.status}`,
      ...(currentPhone ? [`رقم التليفون (اختياري): ${currentPhone}`] : []),
      familyLines,
    ].join('\n')

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {})
    }
    setCopiedCard(true)
    setTimeout(() => setCopiedCard(false), 2000)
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
        .digital-id-section {
          scroll-margin-top: 24px;
        }
        .digital-id-selector {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        .digital-id-pill,
        .theme-dark .digital-id-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(15, 35, 60, 0.22);
          background-color: #ffffff !important;
          color: #0f233c !important;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .digital-id-pill span,
        .theme-dark .digital-id-pill span {
          color: #0f233c !important;
        }
        .digital-id-pill img {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          object-fit: cover;
        }
        .digital-id-pill.is-active,
        .digital-id-pill.is-active:hover,
        .theme-dark .digital-id-pill.is-active,
        .theme-dark .digital-id-pill.is-active:hover {
          background-color: #f3d078 !important;
          color: #0f233c !important;
          border-color: #d4ae52 !important;
        }
        .digital-id-pill.is-active span,
        .theme-dark .digital-id-pill.is-active span {
          color: #0f233c !important;
          font-weight: 800;
        }
        .digital-id-card {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 20px;
          align-items: start;
          padding: 22px;
          border-radius: 20px;
          background: linear-gradient(135deg, #0f233c 0%, #19375c 100%);
          color: #ffffff;
          border: 1.5px solid rgba(243, 208, 120, 0.45);
        }
        @media (max-width: 680px) {
          .digital-id-card {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .digital-id-profile,
          .digital-id-actions,
          .digital-id-qr-box {
            justify-content: center;
            margin-inline: auto;
          }
        }
        .digital-id-profile {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .digital-id-avatar {
          width: 84px;
          height: 84px;
          border-radius: 16px;
          object-fit: cover;
          border: 2px solid #f3d078;
          flex-shrink: 0;
        }
        .digital-id-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 800;
          color: #f3d078;
          background-color: rgba(243, 208, 120, 0.14);
          padding: 4px 10px;
          border-radius: 999px;
          margin-bottom: 6px;
        }
        .digital-id-name {
          margin: 0 0 4px;
          font-size: 1.25rem;
          font-weight: 800;
          color: #ffffff !important;
        }
        .digital-id-meta {
          margin: 0;
          font-size: 0.88rem;
          color: #f1f5f9 !important;
          line-height: 1.6;
        }
        .digital-id-phone-row {
          margin-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          max-width: 340px;
        }
        .digital-id-phone-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #f3d078 !important;
        }
        .digital-id-phone-input {
          width: 100%;
          padding: 8px 12px;
          border-radius: 10px;
          border: 1px solid rgba(243, 208, 120, 0.45);
          background-color: rgba(255, 255, 255, 0.96);
          color: #0f233c;
          font-size: 0.86rem;
          font-weight: 600;
        }
        .digital-id-qr-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          background-color: #ffffff;
          color: #0f233c;
          padding: 12px;
          border-radius: 16px;
        }
        .digital-id-qr-svg {
          display: block;
          border-radius: 8px;
        }
        .digital-id-qr-code {
          font-size: 0.78rem;
          font-weight: 800;
          color: #0f233c !important;
          letter-spacing: 0.02em;
        }
        .digital-id-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 14px;
        }
        .digital-id-btn,
        .theme-dark .digital-id-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 16px;
          border-radius: 999px;
          border: 1.5px solid #f3d078 !important;
          background-color: #1c3d66 !important;
          color: #ffffff !important;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .digital-id-btn span,
        .digital-id-btn svg,
        .theme-dark .digital-id-btn span,
        .theme-dark .digital-id-btn svg {
          color: #ffffff !important;
          stroke: #ffffff !important;
        }
        .digital-id-btn:hover,
        .theme-dark .digital-id-btn:hover {
          background-color: #f3d078 !important;
          color: #0f233c !important;
        }
        .digital-id-btn:hover span,
        .digital-id-btn:hover svg,
        .theme-dark .digital-id-btn:hover span,
        .theme-dark .digital-id-btn:hover svg {
          color: #0f233c !important;
          stroke: #0f233c !important;
        }
        .digital-id-scan-preview {
          margin-top: 14px;
          padding: 14px;
          border-radius: 14px;
          background-color: rgba(255, 255, 255, 0.08);
          border: 1px dashed rgba(243, 208, 120, 0.55);
          font-size: 0.84rem;
          color: #f8fafc;
          line-height: 1.65;
        }
        .digital-id-family-panel {
          margin-top: 18px;
          padding: 18px;
          border-radius: 18px;
          background-color: #f8fafc;
          border: 1px solid rgba(15, 35, 60, 0.14);
        }
        .theme-dark .digital-id-family-panel {
          background-color: #132337;
          border-color: rgba(243, 208, 120, 0.24);
        }
        .digital-id-family-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 12px;
        }
        .digital-id-family-title {
          margin: 0;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 1rem;
          font-weight: 800;
        }
        .digital-id-family-form {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(165px, 1fr));
          gap: 10px;
          margin-bottom: 14px;
        }
        .digital-id-family-input {
          padding: 8px 11px;
          border-radius: 10px;
          border: 1px solid rgba(15, 35, 60, 0.22);
          background-color: #ffffff;
          color: #0f233c;
          font-size: 0.84rem;
        }
        .digital-id-family-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 10px;
          border: none;
          background-color: #0f233c;
          color: #f3d078;
          font-size: 0.84rem;
          font-weight: 800;
          cursor: pointer;
        }
        .digital-id-family-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
          gap: 12px;
        }
        .digital-id-family-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 14px;
          background-color: #ffffff;
          border: 1px solid rgba(15, 35, 60, 0.14);
          color: #0f233c;
        }
        .theme-dark .digital-id-family-card {
          background-color: #1b304b;
          color: #f8fafc;
          border-color: rgba(243, 208, 120, 0.24);
        }
        .digital-id-family-info {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }
        .digital-id-family-avatar {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          object-fit: cover;
          flex-shrink: 0;
        }
        .digital-id-family-remove {
          border: none;
          background: transparent;
          color: #b91c1c;
          cursor: pointer;
          padding: 4px;
        }
        @media print {
          .topline,
          .site-header,
          .quick-access-bar,
          .search-ribbon,
          .digital-id-selector,
          .digital-id-actions,
          .digital-id-phone-row,
          .digital-id-family-form,
          .digital-id-family-remove,
          .site-footer {
            display: none !important;
          }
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
        </div>
      </div>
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

      <section className="section digital-id-section" id="digital-id" aria-label="بطاقة العضوية الرقمية">
        <div className="section-heading">
          <div>
            <span className="kicker"><IdCard size={15} aria-hidden="true" /> التحول الرقمي</span>
            <h2>بطاقة العضوية الرقمية <em>(QR Code)</em></h2>
          </div>
          <p>نموذج تفاعلي لبطاقة العضوية الرقمية لأعضاء قائمة التغيير والتطوير الـ ٩ وربطها بالعضوية والأسرة في نادي الإعلاميين الرياضي — ٦ أكتوبر.</p>
        </div>

        <div className="digital-id-selector" role="tablist" aria-label="اختيار عضو القائمة لعرض بطاقته الرقمية">
          {slateMembers.map((member) => {
            const isSelected = member.id === activeMember.id
            return (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={isSelected ? 'digital-id-pill is-active' : 'digital-id-pill'}
                onClick={() => {
                  setSelectedMemberId(member.id)
                  setCopiedCard(false)
                }}
              >
                <img src={member.image} alt={member.name} />
                <span>{member.name}</span>
              </button>
            )
          })}
        </div>

        <article className="digital-id-card">
          <div>
            <div className="digital-id-profile">
              <img src={activeMember.image} alt={activeMember.fullName} className="digital-id-avatar" />
              <div>
                <span className="digital-id-badge">
                  <QrCode size={14} aria-hidden="true" />
                  بطاقة عضوية رقمية موثقة
                </span>
                <h3 className="digital-id-name">{activeMember.fullName}</h3>
                <p className="digital-id-meta">
                  {activeMember.role} · {activeMember.sector}
                  <br />
                  رقم العضوية: <strong>{activeMember.memberNumber}</strong> · {activeMember.status}
                  {currentPhone ? (
                    <>
                      <br />
                      رقم التليفون (اختياري): <strong>{currentPhone}</strong>
                    </>
                  ) : null}
                </p>
              </div>
            </div>

            <div className="digital-id-phone-row">
              <label htmlFor="member-optional-phone" className="digital-id-phone-label">
                <Phone size={13} aria-hidden="true" />
                رقم التليفون (اختياري)
              </label>
              <input
                id="member-optional-phone"
                type="tel"
                value={currentPhone}
                onChange={(e) =>
                  setMemberPhones((prev) => ({
                    ...prev,
                    [activeMember.id]: e.target.value,
                  }))
                }
                placeholder="اختياري — اتركه فارغاً أو أدخل رقم التليفون"
                className="digital-id-phone-input"
              />
            </div>

            <div className="digital-id-actions">
              <button type="button" className="digital-id-btn" style={{ color: '#ffffff' }} onClick={handleCopyCardInfo}>
                {copiedCard ? <Check size={15} color="#ffffff" aria-hidden="true" /> : <Copy size={15} color="#ffffff" aria-hidden="true" />}
                <span style={{ color: '#ffffff' }}>{copiedCard ? 'تم نسخ بيانات البطاقة' : 'نسخ بيانات العضوية'}</span>
              </button>
              <button type="button" className="digital-id-btn" style={{ color: '#ffffff' }} onClick={() => window.print()}>
                <Printer size={15} color="#ffffff" aria-hidden="true" />
                <span style={{ color: '#ffffff' }}>طباعة البطاقة</span>
              </button>
              <button type="button" className="digital-id-btn" style={{ color: '#ffffff' }} onClick={() => setScanOpen((prev) => !prev)}>
                <ScanLine size={15} color="#ffffff" aria-hidden="true" />
                <span style={{ color: '#ffffff' }}>{scanOpen ? 'إخفاء معاينة QR' : 'معاينة بيانات QR والأسرة'}</span>
              </button>
            </div>

            {scanOpen && (
              <div className="digital-id-scan-preview">
                <strong>محتوى رمز QR للعضوية والأسرة:</strong>
                <div>الاسم: {activeMember.fullName}</div>
                <div>القطاع: {activeMember.sector}</div>
                <div>رقم العضوية: {activeMember.memberNumber}</div>
                <div>رقم التليفون (اختياري): {currentPhone || 'غير مضاف (اختياري)'}</div>
                <div>عدد أفراد الأسرة المرتبطين: {currentFamily.length}</div>
              </div>
            )}
          </div>

          <div className="digital-id-qr-box">
            <MemberQrCode payload={qrPayload} label={activeMember.fullName} />
            <span className="digital-id-qr-code">{activeMember.memberNumber}</span>
          </div>
        </article>

        <div className="digital-id-family-panel">
          <div className="digital-id-family-head">
            <h4 className="digital-id-family-title">
              <Users size={17} aria-hidden="true" />
              بيانات الأسرة وأرقام وصور العضويات ({currentFamily.length})
            </h4>
            <a href="#members-database" className="text-link">
              الذهاب إلى قاعدة بيانات الأعضاء ←
            </a>
          </div>

          <form className="digital-id-family-form" onSubmit={handleAddFamilyMember}>
            <input
              type="text"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="اسم فرد الأسرة"
              className="digital-id-family-input"
              required
            />
            <select
              value={familyRelation}
              onChange={(e) => setFamilyRelation(e.target.value)}
              aria-label="صلة القرابة"
              className="digital-id-family-input"
            >
              <option value="زوجة">زوجة</option>
              <option value="زوج">زوج</option>
              <option value="ابن">ابن</option>
              <option value="ابنة">ابنة</option>
            </select>
            <input
              type="text"
              value={familyMemberNumber}
              onChange={(e) => setFamilyMemberNumber(e.target.value)}
              placeholder="رقم عضوية الفرد"
              className="digital-id-family-input"
            />
            <input
              type="text"
              value={familyImage}
              onChange={(e) => setFamilyImage(e.target.value)}
              placeholder="مسار صورة العضوية (مثال: /family-1.jpg)"
              className="digital-id-family-input"
            />
            <input
              type="tel"
              value={familyPhone}
              onChange={(e) => setFamilyPhone(e.target.value)}
              placeholder="رقم التليفون (اختياري)"
              className="digital-id-family-input"
            />
            <button type="submit" className="digital-id-family-submit">
              <Plus size={15} aria-hidden="true" />
              <span>إضافة فرد للأسرة</span>
            </button>
          </form>

          {currentFamily.length > 0 ? (
            <div className="digital-id-family-grid">
              {currentFamily.map((member) => (
                <div key={member.id} className="digital-id-family-card">
                  <div className="digital-id-family-info">
                    <img src={member.image || logoUrl} alt={member.name} className="digital-id-family-avatar" />
                    <div>
                      <strong>{member.name}</strong>
                      <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>{member.relation}</div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>رقم العضوية: {member.memberNumber}</div>
                      {member.phone ? (
                        <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>تليفون (اختياري): {member.phone}</div>
                      ) : null}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`حذف ${member.name}`}
                    onClick={() => handleRemoveFamilyMember(member.id)}
                    className="digital-id-family-remove"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ margin: 0, fontSize: '0.84rem', opacity: 0.85 }}>
              يمكنك إضافة أفراد الأسرة وأرقام وصور عضوياتهم ليظهروا ضمن بيانات العضوية ورمز QR.
            </p>
          )}
        </div>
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
