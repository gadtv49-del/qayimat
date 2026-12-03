'use client'

import { useMemo, useRef, useState } from 'react'
import { Database, Phone, User } from 'lucide-react'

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
  },
  {
    serial: '2',
    name: 'حسن بهي',
    nickname: '',
    membershipStatus: '',
    membershipNumber: '',
    sector: 'الشركة المصرية لمدينة الإنتاج الإعلامى EMPC',
    mobiles: [],
    photo: '/hassan-bahy.jpg',
    notes: '',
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
  },
]

function normalizeArabic(text: string): string {
  return text
    .toLocaleLowerCase('ar')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ًٌٍَُِّْ]/g, '')
    .trim()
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
        gap: '5px',
        padding: '2px 9px',
        borderRadius: '999px',
        fontSize: '0.76rem',
        fontWeight: 700,
        backgroundColor: 'rgba(22, 163, 74, 0.14)',
        color: '#15803d',
        border: '1px solid rgba(22, 163, 74, 0.28)',
      }}
    >
      <span
        aria-hidden="true"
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
  const sectorContentRef = useRef<HTMLDivElement | null>(null)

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

      return searchableText
