'use client'

import { useMemo, useRef, useState } from 'react'
import { CalendarCheck, Compass, Database, FileText, MessageSquare, Phone, User } from 'lucide-react'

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

const QUICK_LINKS = [
  { href: '#program', label: 'البرنامج الانتخابي (المحور 03)', icon: FileText },
  { href: '#my-bookings', label: 'حجوزاتي التفاعلية', icon: CalendarCheck },
  { href: '#candidate-contact', label: 'تواصل مع مرشحك', icon: Phone },
  { href: '#suggestions', label: 'مقترحات الأعضاء لتطوير النادى', icon: MessageSquare },
] as const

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

      return searchableText.includes(normalizedQuery)
    })
  }, [activeTab, query])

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
        .members-quick-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-bottom: 18px;
          padding: 10px 12px;
          border-radius: 14px;
          background: rgba(15, 35, 60, 0.04);
          border: 1px solid rgba(15, 35, 60, 0.1);
        }
        .members-quick-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #0f233c;
          margin-left: 4px;
        }
        .members-quick-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 600;
          text-decoration: none;
          color: #0f233c;
          background: #ffffff;
          border: 1px solid rgba(15, 35, 60, 0.14);
          transition: transform 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
        }
        .members-quick-link:hover {
          transform: translateY(-1px);
          border-color: #8b1e2b;
          background: #fff8f8;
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
          اختر القطاع لعرض الأعضاء التابعين له والبحث السريع بالاسم أو رقم الهاتف.
        </p>
      </div>

      <nav className="members-quick-bar" aria-label="وصول سريع للأقسام التنظيمية">
        <span className="members-quick-label">
          <Compass size={14} />
          وصول سريع:
        </span>
        {QUICK_LINKS.map(({ href, label, icon: Icon }) => (
          <a key={href} href={href} className="members-quick-link">
            <Icon size={13} />
            {label}
          </a>
        ))}
      </nav>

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
              placeholder={`ابحث في ${activeTab} بالاسم أو رقم الهاتف...`}
              aria-label="ابحث في قاعدة بيانات الأعضاء"
            />
          </div>
          <div className="members-db-count" aria-live="polite">
            {activeTab}: <strong>{filteredMembers.length.toLocaleString('ar-EG')}</strong>
          </div>
        </div>

        {filteredMembers.length === 0 ? (
          <div className="members-db-empty">
            <p>لا توجد سجلات مطابقة في «{activeTab}» حالياً.</p>
            <span>جرّب تعديل كلمة البحث، أو أضف سجلات الأعضاء في قائمة البيانات.</span>
          </div>
        ) : (
          <>
            <div className="members-db-table-wrap">
              <table className="members-db-table">
                <thead>
                  <tr>
                    <th>م</th>
                    <th>الصورة</th>
                    <th>الاسم</th>
                    <th>اسم الشهرة</th>
                    <th>الصفة</th>
                    <th>القطاع</th>
                    <th>رقم العضوية</th>
                    <th>الهاتف</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map((member, idx) => (
                    <tr key={`${member.serial}-${member.name}-${idx}`}>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="members-db-cards">
              {filteredMembers.map((member, idx) => (
                <article className="members-db-card" key={`card-${member.serial}-${member.name}-${idx}`}>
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
                          اسم الشهرة : {member.nickname}
                        </p>
                      )}
                    </div>
                  </div>

                  <dl className="members-db-meta" style={{ marginTop: '14px' }}>
                    {member.membershipNumber && (
                      <div>
                        <dt>رقم العضوية</dt>
                        <dd>
                          <strong>{member.membershipNumber}</strong>
                        </dd>
                      </div>
                    )}

                    {member.mobiles && member.mobiles.length > 0 && (
                      <div>
                        <dt>الهاتف</dt>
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
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
