'use client'

import { useMemo, useState } from 'react'
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Coffee,
  CreditCard,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
  Upload,
  UserCheck,
  Waves,
} from 'lucide-react'

type FacilityCategory = 'الكل' | 'الألعاب الرياضية' | 'حمامات السباحة' | 'الكافتيريات'

type TimeSlot = {
  id: string
  label: string
  status: 'متاح' | 'مشغول'
  note?: string
}

type FacilityItem = {
  id: string
  category: Exclude<FacilityCategory, 'الكل'>
  title: string
  subtitle: string
  schedule: string
  status: 'مؤكد' | 'متاح للحجز' | 'قيد المراجعة'
  slots: TimeSlot[]
}

const BOOKING_MANAGER = {
  name: 'مسؤول منظومة الحجوزات',
  role: 'متابعة وتنسيق حجوزات الأعضاء والمواعيد',
  phone: '01000000000',
  whatsapp: '201000000000',
}

const FACILITIES: FacilityItem[] = [
  {
    id: 'fb-padel',
    category: 'الألعاب الرياضية',
    title: 'ملاعب كرة القدم والتنس والبادل',
    subtitle: 'تنظيم فترات التدريب والمباريات الودية للأعضاء وأسرهم بأولوية واضحة.',
    schedule: 'يومياً: 08:00 ص – 11:30 م',
    status: 'متاح للحجز',
    slots: [
      { id: 's1', label: '08:00 ص – 10:00 ص', status: 'متاح' },
      { id: 's2', label: '10:00 ص – 12:00 م', status: 'مشغول', note: 'أكاديمية الناشئين' },
      { id: 's3', label: '04:00 م – 06:00 م', status: 'متاح' },
      { id: 's4', label: '06:00 م – 08:00 م', status: 'مشغول', note: 'مباريات مجدولة' },
      { id: 's5', label: '08:00 م – 10:00 م', status: 'متاح' },
      { id: 's6', label: '10:00 م – 11:30 م', status: 'متاح' },
    ],
  },
  {
    id: 'sports-hall',
    category: 'الألعاب الرياضية',
    title: 'الصالات المغطاة والسلة والطائرة',
    subtitle: 'جدولة المواعيد الأسبوعية للفرق والأكاديميات لتقليل التزاحم والانتظار.',
    schedule: 'يومياً: 09:00 ص – 10:30 م',
    status: 'مؤكد',
    slots: [
      { id: 's1', label: '09:00 ص – 11:30 ص', status: 'متاح' },
      { id: 's2', label: '12:00 م – 03:00 م', status: 'متاح' },
      { id: 's3', label: '03:00 م – 06:00 م', status: 'مشغول', note: 'تدريب الفرق' },
      { id: 's4', label: '06:00 م – 08:30 م', status: 'مشغول', note: 'الأكاديمية الرياضية' },
      { id: 's5', label: '08:30 م – 10:30 م', status: 'متاح' },
    ],
  },
  {
    id: 'olympic-pool',
    category: 'حمامات السباحة',
    title: 'حمام السباحة الرئيسي والأوليمبي',
    subtitle: 'تقسيم فترات السباحة الحرة والتمارين المنظمة حسب الفئات العمرية.',
    schedule: 'فترات صباحية ومسائية منظمة',
    status: 'مؤكد',
    slots: [
      { id: 's1', label: '08:00 ص – 10:00 ص', status: 'متاح', note: 'سباحة حرة' },
      { id: 's2', label: '10:00 ص – 12:00 م', status: 'مشغول', note: 'تدريب السباحة' },
      { id: 's3', label: '01:00 م – 04:00 م', status: 'متاح' },
      { id: 's4', label: '04:00 م – 07:00 م', status: 'مشغول', note: 'فترة ذروة وتدريب' },
      { id: 's5', label: '07:00 م – 10:00 م', status: 'متاح' },
    ],
  },
  {
    id: 'kids-pool',
    category: 'حمامات السباحة',
    title: 'حمام السباحة الترفيهي والأطفال',
    subtitle: 'مواعيد مخصصة للأسر والأطفال بإشراف ومتابعة واضحة للحجوزات.',
    schedule: 'يومياً: 10:00 ص – 08:00 م',
    status: 'متاح للحجز',
    slots: [
      { id: 's1', label: '10:00 ص – 12:30 م', status: 'متاح' },
      { id: 's2', label: '12:30 م – 03:00 م', status: 'مشغول', note: 'صيانة وتعقيم دوري' },
      { id: 's3', label: '03:00 م – 05:30 م', status: 'متاح' },
      { id: 's4', label: '05:30 م – 08:00 م', status: 'مشغول', note: 'مكتمل العدد' },
    ],
  },
  {
    id: 'main-cafe',
    category: 'الكافتيريات',
    title: 'كافتيريا النادي الرئيسية والتراسات',
    subtitle: 'تنسيق الجلسات العائلية واللقاءات والفعاليات الصغيرة للأعضاء.',
    schedule: 'يومياً: 07:30 ص – 12:00 ص',
    status: 'متاح للحجز',
    slots: [
      { id: 's1', label: '07:30 ص – 11:00 ص', status: 'متاح', note: 'إفطار عائلي' },
      { id: 's2', label: '11:00 ص – 03:00 م', status: 'متاح' },
      { id: 's3', label: '05:00 م – 08:30 م', status: 'مشغول', note: 'حجوزات مسائية مرتفعة' },
      { id: 's4', label: '08:30 م – 12:00 ص', status: 'متاح' },
    ],
  },
  {
    id: 'pool-lounge',
    category: 'الكافتيريات',
    title: 'ركن المشروبات والضيافة العائلية',
    subtitle: 'تقديم خدمات خفيفة ومريحة للأسرة والضيوف في أوقات الذروة.',
    schedule: 'يومياً: 09:00 ص – 11:00 م',
    status: 'قيد المراجعة',
    slots: [
      { id: 's1', label: '09:00 ص – 01:00 م', status: 'متاح' },
      { id: 's2', label: '01:00 م – 05:00 م', status: 'متاح' },
      { id: 's3', label: '05:00 م – 09:00 م', status: 'مشغول', note: 'أوقات الذروة' },
      { id: 's4', label: '09:00 م – 11:00 م', status: 'متاح' },
    ],
  },
]

const CATEGORIES: FacilityCategory[] = ['الكل', 'الألعاب الرياضية', 'حمامات السباحة', 'الكافتيريات']

function getCategoryIcon(category: Exclude<FacilityCategory, 'الكل'>) {
  if (category === 'الألعاب الرياضية') return Trophy
  if (category === 'حمامات السباحة') return Waves
  return Coffee
}

export default function MyBookingsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FacilityCategory>('الكل')
  const [email, setEmail] = useState('')
  const [membershipNo, setMembershipNo] = useState('')
  const [cardFileName, setCardFileName] = useState('')
  const [cardPreviewUrl, setCardPreviewUrl] = useState<string | null>(null)
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>(FACILITIES[0].id)
  const [selectedSlotId, setSelectedSlotId] = useState<string>(FACILITIES[0].slots[0].id)
  const [submittedNote, setSubmittedNote] = useState<string | null>(null)

  const visibleFacilities = useMemo(() => {
    if (selectedCategory === 'الكل') return FACILITIES
    return FACILITIES.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  const activeFacility = useMemo(
    () => FACILITIES.find((f) => f.id === selectedFacilityId) ?? FACILITIES[0],
    [selectedFacilityId]
  )

  const availableCount = useMemo(
    () => activeFacility.slots.filter((slot) => slot.status === 'متاح').length,
    [activeFacility]
  )

  const busyCount = useMemo(
    () => activeFacility.slots.filter((slot) => slot.status === 'مشغول').length,
    [activeFacility]
  )

  function handleSelectFacility(facility: FacilityItem) {
    setSelectedFacilityId(facility.id)
    const firstAvailable = facility.slots.find((slot) => slot.status === 'متاح') ?? facility.slots[0]
    if (firstAvailable) {
      setSelectedSlotId(firstAvailable.id)
    }
  }

  function handleCardUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setCardFileName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCardPreviewUrl(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  function handleSubmitRequest(e: React.FormEvent) {
    e.preventDefault()
    const chosenSlot = activeFacility.slots.find((s) => s.id === selectedSlotId)
    const slotText = chosenSlot ? `${chosenSlot.label} (${chosenSlot.status})` : activeFacility.schedule
    setSubmittedNote(
      `تم تسجيل طلب المعاينة التجريبي لـ «${activeFacility.title}» في الفترة «${slotText}» بالبريد (${email || 'غير محدد'}) ورقم العضوية (${membershipNo || 'غير محدد'})${
        cardFileName ? ` مع إرفاق صورة الكارنيه (${cardFileName})` : ''
      }.`
    )
  }

  return (
    <section
      id="my-bookings"
      aria-labelledby="my-bookings-heading"
      style={{
        margin: '32px auto',
        padding: '28px 22px',
        borderRadius: '24px',
        background: 'linear-gradient(145deg, #0f233c 0%, #173356 55%, #2b131d 100%)',
        color: '#ffffff',
        boxShadow: '0 18px 40px rgba(15, 35, 60, 0.18)',
        border: '1px solid rgba(212, 175, 55, 0.28)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 700,
              backgroundColor: 'rgba(212, 175, 55, 0.16)',
              color: '#f3d27a',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              marginBottom: '10px',
            }}
          >
            <Sparkles size={14} />
            المحور 03 — التطوير الخدمي وجودة الحياة
          </span>
          <h2 id="my-bookings-heading" style={{ margin: 0, fontSize: '1.65rem', fontWeight: 800 }}>
            منظومة <span style={{ color: '#f3d27a' }}>«حجوزاتي»</span> التفاعلية للأعضاء
          </h2>
          <p style={{ margin: '8px 0 0', color: 'rgba(255,255,255,0.84)', maxWidth: '720px', lineHeight: 1.65 }}>
            رؤية عملية وتجريبية تجمع مواعيد الألعاب الرياضية وحمامات السباحة والكافتيريات في واجهة واحدة، مع توضيح الأوقات المتاحة والمشغولة وإثبات العضوية بالبريد الإلكتروني وصورة كارنيه العضوية.
          </p>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '14px',
            backgroundColor: 'rgba(139, 30, 43, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            fontSize: '0.82rem',
          }}
        >
          <CalendarCheck size={16} color="#f3d27a" />
          <span>مقترح تطويري ضمن البرنامج الانتخابي</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 16px',
          borderRadius: '16px',
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(243, 210, 122, 0.3)',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '12px',
              backgroundColor: 'rgba(243, 210, 122, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f3d27a',
            }}
          >
            <UserCheck size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#f3d27a', fontWeight: 700 }}>المسؤول عن الحجوزات</div>
            <div style={{ fontSize: '0.98rem', fontWeight: 800 }}>
              {BOOKING_MANAGER.name}{' '}
              <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>
                — {BOOKING_MANAGER.role}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <a
            href={`tel:${BOOKING_MANAGER.phone}`}
            dir="ltr"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '8px 14px',
              borderRadius: '12px',
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              textDecoration: 'none',
              fontSize: '0.84rem',
              fontWeight: 700,
            }}
          >
            <Phone size={15} color="#f3d27a" />
            <span>{BOOKING_MANAGER.phone}</span>
          </a>

          <a
            href={`https://wa.me/${BOOKING_MANAGER.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '8px 14px',
              borderRadius: '12px',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              textDecoration: 'none',
              fontSize: '0.84rem',
              fontWeight: 700,
            }}
          >
            <MessageCircle size={15} />
            <span dir="ltr">+{BOOKING_MANAGER.whatsapp}</span>
            <span>واتساب</span>
          </a>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: '8px 16px',
                borderRadius: '999px',
                border: active ? '1px solid #f3d27a' : '1px solid rgba(255,255,255,0.2)',
                backgroundColor: active ? '#8b1e2b' : 'rgba(255,255,255,0.08)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.84rem',
                cursor: 'pointer',
              }}
            >
              {category}
            </button>
          )
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '14px',
          marginBottom: '22px',
        }}
      >
        {visibleFacilities.map((item) => {
          const Icon = getCategoryIcon(item.category)
          const isSelected = selectedFacilityId === item.id
          const itemAvailable = item.slots.filter((s) => s.status === 'متاح').length
          const itemBusy = item.slots.filter((s) => s.status === 'مشغول').length

          return (
            <div
              key={item.id}
              onClick={() => handleSelectFacility(item)}
              style={{
                cursor: 'pointer',
                padding: '16px',
                borderRadius: '18px',
                backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.07)',
                border: isSelected ? '1.5px solid #f3d27a' : '1px solid rgba(255, 255, 255, 0.14)',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: '#f3d27a',
                  }}
                >
                  <Icon size={14} />
                  {item.category}
                </span>
                <span
                  style={{
                    padding: '3px 9px',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    backgroundColor:
                      item.status === 'مؤكد'
                        ? 'rgba(22, 163, 74, 0.22)'
                        : item.status === 'متاح للحجز'
                          ? 'rgba(243, 210, 122, 0.22)'
                          : 'rgba(139, 30, 43, 0.45)',
                    color: item.status === 'مؤكد' ? '#86efac' : '#f3d27a',
                  }}
                >
                  {item.status}
                </span>
              </div>

              <h3 style={{ margin: '10px 0 6px', fontSize: '1.05rem', fontWeight: 700 }}>{item.title}</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.55 }}>
                {item.subtitle}
              </p>

              <div
                style={{
                  marginTop: '12px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.78rem',
                  color: 'rgba(255,255,255,0.82)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Clock size={13} color="#f3d27a" />
                  {item.schedule}
                </span>
                <span style={{ fontWeight: 700 }}>
                  <strong style={{ color: '#86efac' }}>{itemAvailable} متاح</strong> ·{' '}
                  <strong style={{ color: '#fca5a5' }}>{itemBusy} مشغول</strong>
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div
        style={{
          padding: '18px',
          borderRadius: '18px',
          backgroundColor: 'rgba(10, 22, 38, 0.55)',
          border: '1px solid rgba(243, 210, 122, 0.28)',
          marginBottom: '22px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '14px',
          }}
        >
          <div>
            <span style={{ fontSize: '0.76rem', color: '#f3d27a', fontWeight: 700 }}>جدول الفترات اليومية</span>
            <h3 style={{ margin: '2px 0 0', fontSize: '1.05rem', fontWeight: 800 }}>
              الأوقات المتاحة والمشغولة — {activeFacility.title}
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '8px', fontSize: '0.78rem', fontWeight: 700 }}>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '999px',
                backgroundColor: 'rgba(22, 163, 74, 0.2)',
                color: '#86efac',
                border: '1px solid rgba(134, 239, 172, 0.35)',
              }}
            >
              متاح: {availableCount}
            </span>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '999px',
                backgroundColor: 'rgba(220, 38, 38, 0.2)',
                color: '#fca5a5',
                border: '1px solid rgba(252, 165, 165, 0.35)',
              }}
            >
              مشغول: {busyCount}
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '10px',
          }}
        >
          {activeFacility.slots.map((slot) => {
            const isBusy = slot.status === 'مشغول'
            const isChosen = selectedSlotId === slot.id

            return (
              <button
                key={slot.id}
                type="button"
                disabled={isBusy}
                onClick={() => !isBusy && setSelectedSlotId(slot.id)}
                style={{
                  textAlign: 'right',
                  padding: '12px',
                  borderRadius: '14px',
                  border: isChosen && !isBusy
                    ? '1.5px solid #f3d27a'
                    : isBusy
                      ? '1px solid rgba(252, 165, 165, 0.25)'
                      : '1px solid rgba(134, 239, 172, 0.3)',
                  backgroundColor: isBusy
                    ? 'rgba(127, 29, 29, 0.24)'
                    : isChosen
                      ? 'rgba(243, 210, 122, 0.18)'
                      : 'rgba(20, 83, 45, 0.24)',
                  color: '#ffffff',
                  cursor: isBusy ? 'not-allowed' : 'pointer',
                  opacity: isBusy ? 0.85 : 1,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>{slot.label}</span>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      backgroundColor: isBusy ? 'rgba(239, 68, 68, 0.28)' : 'rgba(34, 197, 94, 0.28)',
                      color: isBusy ? '#fecaca' : '#bbf7d0',
                    }}
                  >
                    {slot.status}
                  </span>
                </div>
                <div style={{ marginTop: '6px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.78)' }}>
                  {isBusy
                    ? slot.note || 'الفترة مشغولة حالياً'
                    : isChosen
                      ? 'محددة للمعاينة التجريبية'
                      : slot.note || 'اضغط لتحديد هذه الفترة المتاحة'}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <form
        onSubmit={handleSubmitRequest}
        style={{
          padding: '20px',
          borderRadius: '20px',
          backgroundColor: '#ffffff',
          color: '#0f233c',
          boxShadow: '0 10px 28px rgba(0,0,0,0.16)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={20} color="#8b1e2b" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
              تجربة الدخول إلى «حجوزاتي» وإثبات العضوية بالكارنيه
            </h3>
          </div>
          <span style={{ fontSize: '0.78rem', color: '#8b1e2b', fontWeight: 700 }}>
            نموذج عرض توضيحي للبرنامج الانتخابي
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px',
          }}
        >
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
              <Mail size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
              البريد الإلكتروني للعضو
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="member@example.com"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '12px',
                border: '1px solid rgba(15,35,60,0.2)',
                fontSize: '0.9rem',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
              <CreditCard size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
              رقم العضوية
            </label>
            <input
              type="text"
              required
              value={membershipNo}
              onChange={(e) => setMembershipNo(e.target.value)}
              placeholder="مثال: ١٧٧٤٤"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '12px',
                border: '1px solid rgba(15,35,60,0.2)',
                fontSize: '0.9rem',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
              <Upload size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
              رفع صورة كارنيه العضوية
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleCardUpload}
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: '12px',
                border: '1px dashed rgba(139,30,43,0.45)',
                backgroundColor: '#fff8f8',
                fontSize: '0.82rem',
              }}
            />
          </div>
        </div>

        {cardPreviewUrl && (
          <div
            style={{
              marginTop: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 12px',
              borderRadius: '14px',
              backgroundColor: '#f8fafc',
              border: '1px solid rgba(15,35,60,0.12)',
            }}
          >
            <img
              src={cardPreviewUrl}
              alt="معاينة صورة كارنيه العضوية"
              style={{ width: '68px', height: '46px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <div style={{ fontSize: '0.82rem' }}>
              <strong>تمت معاينة صورة الكارنيه:</strong> {cardFileName}
            </div>
          </div>
        )}

        <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: '#8b1e2b',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: 'pointer',
            }}
          >
            تأكيد الدخول ومعاينة الحجز
          </button>
        </div>

        {submittedNote && (
          <div
            role="status"
            style={{
              marginTop: '14px',
              padding: '12px 14px',
              borderRadius: '12px',
              backgroundColor: '#f0fdf4',
              border: '1px solid #86efac',
              color: '#15803d',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <CheckCircle2 size={18} />
            <span>{submittedNote}</span>
          </div>
        )}
      </form>
    </section>
  )
}
