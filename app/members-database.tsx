'use client'

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Check, Copy, Database, IdCard, Phone, Plus, Printer, QrCode, ScanLine, Trash2, User, Users, X } from 'lucide-react'

export type FamilyMemberRecord = {
  id: string
  name: string
  relation: string
  memberNumber: string
  photo: string
  phone?: string
}

export type MemberRecord = {
  serial: string
  name: string
  nickname?: string
  membershipStatus?: string
  membershipNumber?: string
  sector: string
  committee?: string
  mobiles?: string[]
  photo?: string
  notes?: string
  family?: FamilyMemberRecord[]
}

const SECTORS = [
  'قطاع التليفزيون',
  'قطاع الإذاعة',
  'قطاع الإنتاج',
  'قطاع الأمن',
  'القطاع الإقتصادى',
  'قطاع الأمانة العامة',
  'قطاع الهندسة الإذاعية',
  'قطاع القنوات الاقليمية',
  'قطاع القنوات المتخصصة',
  'قطاع الأخبار',
  'رئاسة الإتحاد',
  'صوت القاهرة للصوتيات والمرئيات',
  'مجلة الاذاعة والتليفزيون',
  'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
  'الشركة المصرية للقنوات الفضائية CNE',
  'الشركة المصرية للأقمار الصناعية (نايل سات)',
] as const

const INITIAL_MEMBERS: MemberRecord[] = [
  {
    serial: '1',
    name: 'احمد محمد جاد احمد',
    nickname: 'احمد جاد',
    membershipStatus: 'عضو عامل',
    membershipNumber: '١٧٧٤٤',
    sector: 'قطاع التليفزيون',
    mobiles: ['01005111050', '01029955635', '01157060640'],
    photo: '/ahmed-gad.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '1',
    name: 'ياسين مصطفى يسن محمد الفقى',
    nickname: 'ياسين الفقي',
    membershipStatus: 'عضو عامل',
    membershipNumber: '2670',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: ['01006044199', '01111191066'],
    photo: '/yassin-elfeky.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '2',
    name: 'حسن بهي',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: ['01091112368'],
    photo: '/hassan-bahy.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '3',
    name: 'محمد ابو الدهب ابو شوشه',
    nickname: '',
    membershipStatus: 'عضو عامل',
    membershipNumber: '1792',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '',
    notes: '',
    family: [],
  },
  {
    serial: '4',
    name: 'احمد شوقى على قطب',
    nickname: '',
    membershipStatus: 'عضو عامل',
    membershipNumber: '2857',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '',
    notes: '',
    family: [],
  },
  {
    serial: '5',
    name: 'عبد الحميد شحاتة برعى',
    nickname: '',
    membershipStatus: 'عضو عامل',
    membershipNumber: '6850',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '',
    notes: '',
    family: [],
  },
  {
    serial: '6',
    name: 'يوسف نسيم إبراهيم',
    nickname: '',
    membershipStatus: 'عضو عامل',
    membershipNumber: '7197',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '',
    notes: '',
    family: [],
  },
  {
    serial: '7',
    name: 'عدلى السيد عدلى السيد',
    nickname: '',
    membershipStatus: 'عضو عامل',
    membershipNumber: '8548',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '',
    notes: '',
    family: [],
  },
  {
    serial: '8',
    name: 'محمد ابو طالب عبد المطلب',
    nickname: '',
    membershipStatus: 'عضو عامل',
    membershipNumber: '14288',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '',
    notes: '',
    family: [],
  },
  {
    serial: '9',
    name: 'محمد صالح حسين ابو حسين',
    nickname: '',
    membershipStatus: 'عضو عامل',
    membershipNumber: '17239',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '',
    notes: '',
    family: [],
  },
  {
    serial: '1',
    name: 'محمد الهوبي',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'قطاع الهندسة الإذاعية',
    mobiles: [],
    photo: '/mohamed-elhoby.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '2',
    name: 'سيد دياب',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'قطاع الهندسة الإذاعية',
    mobiles: [],
    photo: '/sayed-diab.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '3',
    name: 'حسام سمير',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'قطاع الهندسة الإذاعية',
    mobiles: [],
    photo: '/hossam-samir.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '4',
    name: 'محمد فاروق',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'قطاع الهندسة الإذاعية',
    mobiles: [],
    photo: '/mohamed-farouk.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '1',
    name: 'احمد هيبه',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'قطاع الأمانة العامة',
    mobiles: [],
    photo: '/ahmed-heba.jpg',
    notes: '',
    family: [],
  },
  {
    serial: '1',
    name: 'محمد طارق',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'صوت القاهرة للصوتيات والمرئيات',
    mobiles: [],
    photo: '/mohamed-tarek.jpg',
    notes: '',
    family: [],
  },
]

const FAMILY_STORAGE_KEY = 'qayimat_digital_card_family_v1'
const PHONES_STORAGE_KEY = 'qayimat_digital_card_phones_v1'

function normalizeArabic(text: string): string {
  return text
    .toLocaleLowerCase('ar')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ًٌٍَُِّْ]/g, '')
    .trim()
}

function getMemberKey(member: MemberRecord): string {
  return `${member.sector}::${member.name}::${member.membershipNumber || ''}`
}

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
      width="116"
      height="116"
      role="img"
      aria-label={`رمز QR لبطاقة ${label}`}
      style={{ display: 'block', borderRadius: '8px' }}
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

function MemberAvatar({ photo, name }: { photo?: string; name: string }) {
  if (photo && photo.trim()) {
    return (
      <img
        src={photo}
        alt={name}
        style={{
          width: '62px',
          height: '62px',
          borderRadius: '14px',
          objectFit: 'cover',
          flexShrink: 0,
          border: '1.5px solid rgba(15, 35, 60, 0.16)',
        }}
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      style={{
        width: '62px',
        height: '62px',
        borderRadius: '14px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(15, 35, 60, 0.08)',
        color: '#0f233c',
        border: '1.5px dashed rgba(15, 35, 60, 0.25)',
      }}
    >
      <User size={26} />
    </div>
  )
}

function ActiveMembershipBadge() {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '2px 9px',
        borderRadius: '999px',
        fontSize: '0.76rem',
        fontWeight: 700,
        backgroundColor: '#dcfce7',
        color: '#15803d',
        border: '1px solid #86efac',
      }}
    >
      <span
        aria-hidden="true"
        className="active-status-dot"
        style={{
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          backgroundColor: '#16a34a',
          display: 'inline-block',
        }}
      />
      سارية
    </span>
  )
}

export default function MembersDatabaseSection() {
  const [activeTab, setActiveTab] = useState<string>(SECTORS[0])
  const [query, setQuery] = useState('')
  const [openCardKey, setOpenCardKey] = useState<string | null>(null)
  const [scanOpenKey, setScanOpenKey] = useState<string | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const [optionalPhones, setOptionalPhones] = useState<Record<string, string>>({})
  const [familyByMember, setFamilyByMember] = useState<Record<string, FamilyMemberRecord[]>>({})

  const [familyName, setFamilyName] = useState('')
  const [familyRelation, setFamilyRelation] = useState('زوجة')
  const [familyMemberNumber, setFamilyMemberNumber] = useState('')
  const [familyPhone, setFamilyPhone] = useState('')

  const sectorContentRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    try {
      const savedFamily = window.localStorage.getItem(FAMILY_STORAGE_KEY)
      if (savedFamily) {
        const parsedFamily = JSON.parse(savedFamily)
        if (parsedFamily && typeof parsedFamily === 'object') {
          setFamilyByMember(parsedFamily)
        }
      }
      const savedPhones = window.localStorage.getItem(PHONES_STORAGE_KEY)
      if (savedPhones) {
        const parsedPhones = JSON.parse(savedPhones)
        if (parsedPhones && typeof parsedPhones === 'object') {
          setOptionalPhones(parsedPhones)
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي في المتصفح
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(familyByMember))
    } catch {
      // تجاهل أخطاء التخزين المحلي في المتصفح
    }
  }, [familyByMember])

  useEffect(() => {
    try {
      window.localStorage.setItem(PHONES_STORAGE_KEY, JSON.stringify(optionalPhones))
    } catch {
      // تجاهل أخطاء التخزين المحلي في المتصفح
    }
  }, [optionalPhones])

  function handleSelectSector(sector: string) {
    setActiveTab(sector)
    setQuery('')
    requestAnimationFrame(() => {
      sectorContentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const filteredMembers = useMemo(() => {
    const normalizedQuery = normalizeArabic(query)

    const sectorMembers = INITIAL_MEMBERS.filter((member) => member.sector === activeTab)

    const sortedSectorMembers = [...sectorMembers].sort((a, b) =>
      normalizeArabic(a.name).localeCompare(normalizeArabic(b.name), 'ar')
    )

    const numberedSectorMembers = sortedSectorMembers.map((member, index) => ({
      ...member,
      serial: String(index + 1),
    }))

    if (!normalizedQuery) return numberedSectorMembers

    return numberedSectorMembers.filter((member) => {
      const searchableText = normalizeArabic(
        [
          member.serial,
          member.name,
          member.nickname ?? '',
          member.membershipStatus ?? '',
          member.membershipNumber ?? '',
          member.sector,
          member.committee ?? '',
          ...(member.mobiles ?? []),
          member.notes ?? '',
        ].join(' ')
      )

      return searchableText.includes(normalizedQuery)
    })
  }, [activeTab, query])

  function handleAddFamily(event: FormEvent<HTMLFormElement>, member: MemberRecord) {
    event.preventDefault()
    if (!familyName.trim()) return

    const key = getMemberKey(member)
    const item: FamilyMemberRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: familyName.trim(),
      relation: familyRelation.trim() || 'فرد أسرة',
      memberNumber: familyMemberNumber.trim() || 'غير محدد',
      photo: member.photo || '/logo.png',
      phone: familyPhone.trim() || undefined,
    }

    setFamilyByMember((prev) => ({
      ...prev,
      [key]: [...(prev[key] ?? []), item],
    }))

    setFamilyName('')
    setFamilyMemberNumber('')
    setFamilyPhone('')
  }

  function handleRemoveFamily(memberKey: string, itemId: string) {
    setFamilyByMember((prev) => ({
      ...prev,
      [memberKey]: (prev[memberKey] ?? []).filter((f) => f.id !== itemId),
    }))
  }

  function handleCopyDigitalCard(member: MemberRecord) {
    const key = getMemberKey(member)
    const familyList = familyByMember[key] ?? member.family ?? []
    const phoneVal = (optionalPhones[key] ?? '').trim()

    const familyText = familyList.length
      ? `\nبيانات الأسرة (${familyList.length}):\n` +
        familyList
          .map(
            (f, idx) =>
              `${idx + 1}. ${f.name} (${f.relation}) — رقم عضوية: ${f.memberNumber}${f.phone ? ` — تليفون (اختياري): ${f.phone}` : ''}`,
          )
          .join('\n')
      : '\nبيانات الأسرة: لا يوجد أفراد مضافون حالياً'

    const payloadText = [
      'بطاقة عضوية رقمية — نادي الإعلاميين الرياضي (٦ أكتوبر)',
      `اسم: ${member.name}${member.nickname ? ` (${member.nickname})` : ''}`,
      `قطاع: ${member.sector}`,
      `رقم عضوية: ${member.membershipNumber || 'غير مسجل'}`,
      `صفة/حالة: ${member.membershipStatus || 'عضو'} · سارية`,
      ...(phoneVal ? [`رقم تليفون (اختياري): ${phoneVal}`] : []),
      familyText,
    ].join('\n')

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(payloadText).catch(() => {})
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  function renderSingleDigitalCardBelow(member: MemberRecord) {
    const key = getMemberKey(member)
    if (openCardKey !== key) return null

    const familyList = familyByMember[key] ?? member.family ?? []
    const phoneVal = (optionalPhones[key] ?? '').trim()
    const isScanOpen = scanOpenKey === key
    const isCopied = copiedKey === key

    const familyQrText = familyList
      .map((f) => `${f.name} (${f.relation}) #${f.memberNumber}${f.phone ? ` [ت:${f.phone}]` : ''}`)
      .join(' | ')

    const qrPayload = [
      'MSC_DIGITAL_ID',
      `NAME:${member.name}`,
      `SECTOR:${member.sector}`,
      `MEMBER_NO:${member.membershipNumber || 'N/A'}`,
      `STATUS:${member.membershipStatus || 'عضو'} · سارية`,
      ...(phoneVal ? [`PHONE_OPTIONAL:${phoneVal}`] : []),
      `FAMILY_COUNT:${familyList.length}`,
      ...(familyQrText ? [`FAMILY:${familyQrText}`] : []),
    ].join(' || ')

    return (
      <div
        data-single-digital-card="true"
        className="qayimat-digital-card-panel"
        style={{
          marginTop: '14px',
          padding: '16px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #0f233c 0%, #19375c 100%)',
          color: '#ffffff',
          border: '1.5px solid rgba(243, 208, 120, 0.5)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              fontWeight: 800,
              color: '#f3d078',
              backgroundColor: 'rgba(243, 208, 120, 0.14)',
              padding: '4px 11px',
              borderRadius: '999px',
            }}
          >
            <QrCode size={14} aria-hidden="true" />
            بطاقة عضوية رقمية · {member.sector}
          </span>
          <button
            type="button"
            aria-label="إغلاق بطاقة"
            onClick={() => setOpenCardKey(null)}
            style={{
              border: 'none',
              background: 'rgba(255,255,255,0.12)',
              color: '#ffffff',
              borderRadius: '999px',
              padding: '4px 8px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <X size={15} color="#ffffff" />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1 1 240px' }}>
            <MemberAvatar photo={member.photo} name={member.name} />
            <div>
              <h4 style={{ margin: '0 0 4px', fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>
                {member.name}
              </h4>
              <div style={{ fontSize: '0.84rem', color: '#f1f5f9', lineHeight: 1.55 }}>
                قطاع: <strong>{member.sector}</strong>
                <br />
                رقم عضوية: <strong>{member.membershipNumber || 'غير مسجل'}</strong> · {member.membershipStatus || 'عضو'} · سارية
                {phoneVal ? (
                  <>
                    <br />
                    تليفون (اختياري): <strong>{phoneVal}</strong>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              color: '#0f233c',
              padding: '10px',
              borderRadius: '14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <MemberQrCode payload={qrPayload} label={member.name} />
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#0f233c' }}>
              {member.membershipNumber || 'QR-CARD'}
            </span>
          </div>
        </div>

        <div style={{ marginTop: '12px', maxWidth: '340px' }}>
          <label
            htmlFor={`opt-phone-${key}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', fontWeight: 700, color: '#f3d078', marginBottom: '4px' }}
          >
            <Phone size={12} aria-hidden="true" />
            رقم تليفون (اختياري)
          </label>
          <input
            id={`opt-phone-${key}`}
            type="tel"
            value={phoneVal}
            onChange={(e) =>
              setOptionalPhones((prev) => ({
                ...prev,
                [key]: e.target.value,
              }))
            }
            placeholder="اختياري — اتركه فارغاً أو أدخل رقم تليفون"
            style={{
              width: '100%',
              padding: '7px 11px',
              borderRadius: '10px',
              border: '1px solid rgba(243, 208, 120, 0.45)',
              backgroundColor: '#ffffff',
              color: '#0f233c',
              fontSize: '0.84rem',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          <button
            type="button"
            className="qayimat-white-action-btn"
            onClick={() => handleCopyDigitalCard(member)}
          >
            {isCopied ? <Check size={14} color="#ffffff" /> : <Copy size={14} color="#ffffff" />}
            <span>{isCopied ? 'تم نسخ بيانات بطاقة' : 'نسخ بيانات بطاقة'}</span>
          </button>

          <button
            type="button"
            className="qayimat-white-action-btn"
            onClick={() => window.print()}
          >
            <Printer size={14} color="#ffffff" />
            <span>طباعة بطاقة</span>
          </button>

          <button
            type="button"
            className="qayimat-white-action-btn"
            onClick={() => setScanOpenKey(isScanOpen ? null : key)}
          >
            <ScanLine size={14} color="#ffffff" />
            <span>{isScanOpen ? 'إخفاء بيانات مسح' : 'معاينة بيانات QR والأسرة'}</span>
          </button>
        </div>

        {isScanOpen && (
          <div
            style={{
              marginTop: '12px',
              padding: '12px',
              borderRadius: '12px',
              backgroundColor: 'rgba(255,255,255,0.09)',
              border: '1px dashed rgba(243, 208, 120, 0.55)',
              fontSize: '0.82rem',
              lineHeight: 1.6,
              color: '#ffffff',
            }}
          >
            <strong>بيانات عضو وأسرة عند مسح رمز QR:</strong>
            <div>عضو: {member.name} — {member.sector}</div>
            <div>رقم عضوية: {member.membershipNumber || 'غير مسجل'}</div>
            <div>رقم تليفون (اختياري): {phoneVal || 'غير مضاف (اختياري)'}</div>
            <div>عدد أفراد أسرة: {familyList.length}</div>
            {familyList.length > 0 && (
              <div style={{ marginTop: '6px' }}>
                {familyList.map((f, i) => (
                  <div key={f.id}>
                    {i + 1}. {f.name} ({f.relation}) — رقم عضوية: {f.memberNumber}
                    {f.phone ? ` — تليفون (اختياري): ${f.phone}` : ''}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div
          style={{
            marginTop: '14px',
            padding: '12px',
            borderRadius: '14px',
            backgroundColor: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(243, 208, 120, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: 800, color: '#f3d078', marginBottom: '10px' }}>
            <Users size={15} aria-hidden="true" />
            بيانات أسرة وأرقام عضوياتهم ({familyList.length})
          </div>

          <form
            onSubmit={(e) => handleAddFamily(e, member)}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
              gap: '8px',
              marginBottom: '10px',
            }}
          >
            <input
              type="text"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="اسم فرد أسرة"
              required
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid rgba(15,35,60,0.2)', backgroundColor: '#ffffff', color: '#0f233c', fontSize: '0.82rem' }}
            />
            <select
              value={familyRelation}
              onChange={(e) => setFamilyRelation(e.target.value)}
              aria-label="صلة قرابة"
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid rgba(15,35,60,0.2)', backgroundColor: '#ffffff', color: '#0f233c', fontSize: '0.82rem' }}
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
              placeholder="رقم عضوية فرد"
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid rgba(15,35,60,0.2)', backgroundColor: '#ffffff', color: '#0f233c', fontSize: '0.82rem' }}
            />
            <input
              type="tel"
              value={familyPhone}
              onChange={(e) => setFamilyPhone(e.target.value)}
              placeholder="تليفون فرد (اختياري)"
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid rgba(15,35,60,0.2)', backgroundColor: '#ffffff', color: '#0f233c', fontSize: '0.82rem' }}
            />
            <button
              type="submit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                padding: '7px 12px',
                borderRadius: '9px',
                border: 'none',
                backgroundColor: '#f3d078',
                color: '#0f233c',
                fontSize: '0.82rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              <Plus size={14} />
              <span>إضافة فرد</span>
            </button>
          </form>

          {familyList.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '8px' }}>
              {familyList.map((f) => (
                <div
                  key={f.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '12px',
                    backgroundColor: '#ffffff',
                    color: '#0f233c',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
                    <img
                      src={f.photo || '/logo.png'}
                      alt={f.name}
                      style={{ width: '40px', height: '40px', borderRadius: '9px', objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ fontSize: '0.78rem', lineHeight: 1.4 }}>
                      <strong>{f.name}</strong> ({f.relation})
                      <div>رقم عضوية: <strong>{f.memberNumber}</strong></div>
                      {f.phone ? <div>تليفون (اختياري): {f.phone}</div> : null}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`حذف ${f.name}`}
                    onClick={() => handleRemoveFamily(key, f.id)}
                    style={{ border: 'none', background: 'transparent', color: '#b91c1c', cursor: 'pointer', padding: '4px' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ margin: 0, fontSize: '0.8rem', color: '#e2e8f0' }}>
              أضف أفراد أسرة وأرقام عضوياتهم لتظهر في بطاقة وعند مسح رمز QR.
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <section className="section members-db-section" id="members-database" aria-labelledby="members-db-heading">
      <style>{`
        @keyframes activePulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.65);
            opacity: 1;
          }
          50% {
            transform: scale(1.25);
            box-shadow: 0 0 0 5px rgba(22, 163, 74, 0);
            opacity: 0.75;
          }
        }
        .active-status-dot {
          animation: activePulse 1.8s ease-in-out infinite;
        }
        @media (max-width: 768px) {
          .members-db-section .members-db-table-wrap {
            display: none !important;
          }
          .members-db-section .members-db-cards {
            display: grid !important;
            gap: 14px !important;
          }
        }
        /* منع أي بطاقة رقمية من الظهور قبل كارت العضوية العادية */
        .members-db-section .members-db-card > .qayimat-digital-card-panel ~ .qayimat-digital-card-panel,
        .members-db-section .qayimat-digital-card-panel:not([data-single-digital-card="true"]) {
          display: none !important;
        }
        .members-db-section .digital-card-trigger-btn,
        .members-db-section .qayimat-digital-card-panel .qayimat-white-action-btn,
        .theme-dark .members-db-section .digital-card-trigger-btn,
        .theme-dark .members-db-section .qayimat-digital-card-panel .qayimat-white-action-btn {
          color: #ffffff !important;
          -webkit-text-fill-color: #ffffff !important;
        }
        .members-db-section .digital-card-trigger-btn *,
        .members-db-section .qayimat-digital-card-panel .qayimat-white-action-btn *,
        .theme-dark .members-db-section .digital-card-trigger-btn *,
        .theme-dark .members-db-section .qayimat-digital-card-panel .qayimat-white-action-btn * {
          color: #ffffff !important;
          -webkit-text-fill-color: #ffffff !important;
          stroke: #ffffff !important;
        }
        .qayimat-white-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1.5px solid #f3d078;
          background-color: #1c3d66;
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .qayimat-white-action-btn:hover {
          background-color: #275287;
        }
        .digital-card-trigger-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 15px;
          border-radius: 999px;
          border: 1.5px solid #d4ae52;
          background-color: #0f233c;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .digital-card-trigger-btn:hover {
          background-color: #1c3d66;
        }
      `}</style>

      <div className="section-heading">
        <div>
          <span className="kicker">
            <Database size={15} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '6px' }} />
            السجل التنظيمي للأعضاء
          </span>
          <h2 id="members-db-heading">
            قاعدة بيانات <em>أعضاء النادي</em>
          </h2>
        </div>
        <p>
          اختر قطاع لعرض عضوية عادية أولاً ثم بطاقة عضوية رقمية أسفلها مباشرة مع بيانات أسرة.
        </p>
      </div>

      <div className="members-db-tabs" role="tablist" aria-label="تبويبات القطاعات">
        {SECTORS.map((sector) => {
          const isActive = activeTab === sector
          return (
            <button
              key={sector}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={isActive ? 'members-db-tab is-active' : 'members-db-tab'}
              onClick={() => handleSelectSector(sector)}
            >
              {sector}
            </button>
          )
        })}
      </div>

      <div ref={sectorContentRef} id="sector-view" style={{ scrollMarginTop: '24px' }}>
        <div className="members-db-toolbar">
          <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
            <input
              type="search"
              className="members-db-search"
              style={{ width: '100%' }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`ابحث في ${activeTab} بالاسم أو رقم هاتف...`}
              aria-label="ابحث في قاعدة بيانات أعضاء"
            />
          </div>
          <div className="members-db-count" aria-live="polite">
            {activeTab}: <strong>{filteredMembers.length.toLocaleString('ar-EG')}</strong>
          </div>
        </div>

        {filteredMembers.length === 0 ? (
          <div className="members-db-empty">
            <p>لا توجد سجلات مطابقة في «{activeTab}» حالياً.</p>
            <span>جرّب تعديل كلمة البحث، أو أضف سجلات أعضاء في قائمة بيانات.</span>
          </div>
        ) : (
          <>
            <div className="members-db-table-wrap">
              <table className="members-db-table">
                <thead>
                  <tr>
                    <th>م</th>
                    <th>صورة</th>
                    <th>اسم</th>
                    <th>اسم شهرة</th>
                    <th>صفة</th>
                    <th>قطاع</th>
                    <th>رقم عضوية</th>
                    <th>هاتف</th>
                    <th>بطاقة عضوية رقمية</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map((member, idx) => {
                    const key = getMemberKey(member)
                    const isOpen = openCardKey === key
                    return (
                      <tr key={`row-${key}-${idx}`}>
                        <td>{member.serial}</td>
                        <td>
                          <MemberAvatar photo={member.photo} name={member.name} />
                        </td>
                        <td>
                          <strong>{member.name}</strong>
                        </td>
                        <td>{member.nickname || '—'}</td>
                        <td>{member.membershipStatus || '—'}</td>
                        <td>{member.sector}</td>
                        <td>{member.membershipNumber || '—'}</td>
                        <td>
                          {member.mobiles && member.mobiles.length > 0 ? (
                            <div className="members-db-mobiles">
                              {member.mobiles.map((mobile) => (
                                <a key={mobile} href={`tel:${mobile}`}>
                                  <Phone size={12} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '4px' }} />
                                  {mobile}
                                </a>
                              ))}
                            </div>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="digital-card-trigger-btn"
                            onClick={() => setOpenCardKey(isOpen ? null : key)}
                          >
                            <IdCard size={14} color="#ffffff" aria-hidden="true" />
                            <span>{isOpen ? 'إغلاق بطاقة' : 'بطاقة عضوية رقمية'}</span>
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="members-db-cards">
              {filteredMembers.map((member, idx) => {
                const key = getMemberKey(member)
                const isOpen = openCardKey === key
                return (
                  <article className="members-db-card" key={`card-${key}-${idx}`}>
                    {/* 1. عضوية عادية أولاً */}
                    <div className="members-db-card-top">
                      <span className="members-db-sector-badge">• {member.sector}</span>
                      <span className="members-db-serial">#{member.serial}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '10px' }}>
                      <MemberAvatar photo={member.photo} name={member.name} />
                      <div style={{ minWidth: '0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                          {member.membershipStatus && (
                            <span style={{ fontSize: '0.88rem', fontWeight: 700, opacity: 0.85 }}>
                              {member.membershipStatus}
                            </span>
                          )}
                          <ActiveMembershipBadge />
                        </div>
                        <h3 style={{ margin: 0 }}>{member.name}</h3>
                        {member.nickname && (
                          <p className="members-db-nickname" style={{ marginTop: '4px', marginBottom: 0 }}>
                            اسم شهرة : {member.nickname}
                          </p>
                        )}
                      </div>
                    </div>

                    <dl className="members-db-meta" style={{ marginTop: '14px' }}>
                      {member.membershipNumber && (
                        <div>
                          <dt>رقم عضوية</dt>
                          <dd>
                            <strong>{member.membershipNumber}</strong>
                          </dd>
                        </div>
                      )}

                      {member.mobiles && member.mobiles.length > 0 && (
                        <div>
                          <dt>هاتف</dt>
                          <dd>
                            <div className="members-db-mobiles">
                              {member.mobiles.map((mobile) => (
                                <a key={mobile} href={`tel:${mobile}`}>
                                  • {mobile}
                                </a>
                              ))}
                            </div>
                          </dd>
                        </div>
                      )}

                      {member.notes && (
                        <div>
                          <dt>ملاحظات</dt>
                          <dd>{member.notes}</dd>
                        </div>
                      )}
                    </dl>

                    {/* 2. زر بطاقة عضوية رقمية ثم بطاقة واحدة أسفلها مباشرة */}
                    <div style={{ marginTop: '12px' }}>
                      <button
                        type="button"
                        className="digital-card-trigger-btn"
                        onClick={() => setOpenCardKey(isOpen ? null : key)}
                      >
                        <IdCard size={14} color="#ffffff" aria-hidden="true" />
                        <span>{isOpen ? 'إغلاق بطاقة' : 'بطاقة عضوية رقمية'}</span>
                      </button>
                    </div>

                    {isOpen && renderSingleDigitalCardBelow(member)}
                  </article>
                )
              })}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
