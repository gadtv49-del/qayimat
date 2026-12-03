'use client'

import { useMemo, useState } from 'react'
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Coffee,
  CreditCard,
  Mail,
  ShieldCheck,
  Sparkles,
  Trophy,
  Upload,
  Waves,
} from 'lucide-react'

type FacilityCategory = 'الكل' | 'الألعاب الرياضية' | 'حمامات السباحة' | 'الكافتيريات'

type FacilityItem = {
  id: string
  category: Exclude<FacilityCategory, 'الكل'>
  title: string
  subtitle: string
  schedule: string
  status: 'مؤكد' | 'متاح للحجز' | 'قيد المراجعة'
}

const FACILITIES: FacilityItem[] = [
  {
    id: 'fb-padel',
    category: 'الألعاب الرياضية',
    title: 'ملاعب كرة القدم والتنس والبادل',
    subtitle: 'تنظيم فترات التدريب والمباريات الودية للأعضاء وأسرهم بأولوية واضحة.',
    schedule: 'يومياً: 08:00 ص – 11:30 م',
    status: 'متاح للحجز',
  },
  {
    id: 'sports-hall',
    category: 'الألعاب الرياضية',
    title: 'الصالات المغطاة والسلة والطائرة',
    subtitle: 'جدولة المواعيد الأسبوعية للفرق والأكاديميات لتقليل التزاحم والانتظار.',
    schedule: 'يومياً: 09:00 ص – 10:30 م',
    status: 'مؤكد',
  },
  {
    id: 'olympic-pool',
    category: 'حمامات السباحة',
    title: 'حمام السباحة الرئيسي والأوليمبي',
    subtitle: 'تقسيم فترات السباحة الحرة والتمارين المنظمة حسب الفئات العمرية.',
    schedule: 'فترات صباحية ومسائية منظمة',
    status: 'مؤكد',
  },
  {
    id: 'kids-pool',
    category: 'حمامات السباحة',
    title: 'حمام السباحة الترفيهي والأطفال',
    subtitle: 'مواعيد مخصصة للأسر والأطفال بإشراف ومتابعة واضحة للحجوزات.',
    schedule: 'يومياً: 10:00 ص – 08:00 م',
    status: 'متاح للحجز',
  },
  {
    id: 'main-cafe',
    category: 'الكافتيريات',
    title: 'كافتيريا النادي الرئيسية والتراسات',
    subtitle: 'تنسيق الجلسات العائلية واللقاءات والفعاليات الصغيرة للأعضاء.',
    schedule: 'يومياً: 07:30 ص – 12:00 ص',
    status: 'متاح للحجز',
  },
  {
    id: 'pool-lounge',
    category: 'الكافتيريات',
    title: 'ركن المشروبات والضيافة العائلية',
    subtitle: 'تقديم خدمات خفيفة ومريحة للأسرة والضيوف في أوقات الذروة.',
    schedule: 'يومياً: 09:00 ص – 11:00 م',
    status: 'قيد المراجعة',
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
  const [submittedNote, setSubmittedNote] = useState<string | null>(null)

  const visibleFacilities = useMemo(() => {
    if (selectedCategory === 'الكل') return FACILITIES
    return FACILITIES.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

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
    const chosen = FACILITIES.find((f) => f.id === selectedFacilityId) ?? FACILITIES[0]
    setSubmittedNote(
      `تم تسجيل طلب المعاينة التجريبي لـ «${chosen.title}» بالبريد (${email || 'غير محدد'}) ورقم العضوية (${membershipNo || 'غير محدد'})${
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
          marginBottom: '22px',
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
          <p style={{ margin: '8px 0 0', color: 'rgba(255,255,255,0.84)', maxWidth: '700px', lineHeight: 1.65 }}>
            رؤية عملية وتجريبية تجمع مواعيد الألعاب الرياضية وحمامات السباحة والكافتيريات في واجهة واحدة، مع إثبات العضوية بالبريد الإلكتروني وصورة كارنيه العضوية لتقليل التكدس وتنظيم المواعيد.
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '14px',
          marginBottom: '26px',
        }}
      >
        {visibleFacilities.map((item) => {
          const Icon = getCategoryIcon(item.category)
          const isSelected = selectedFacilityId === item.id
          return (
            <div
              key={item.id}
              onClick={() => setSelectedFacilityId(item.id)}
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
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.78rem',
                  color: 'rgba(255,255,255,0.75)',
                }}
              >
                <Clock size={13} color="#f3d27a" />
                <span>{item.schedule}</span>
              </div>
            </div>
          )
        })}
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
