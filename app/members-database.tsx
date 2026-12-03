'use client'

import { useMemo, useState } from 'react'
import { Database, Phone } from 'lucide-react'

export type MemberRecord = {
  serial: string
  name: string
  nickname?: string
  sector: string
  committee?: string
  mobiles?: string[]
  notes?: string
}

const SECTORS = [
  'قطاع التليفزيون',
  'قطاع الإذاعة',
  'قطاع الهندسة الإذاعية',
  'قطاع الإنتاج',
  'مجلة الإذاعة والتليفزيون',
  'قطاع الأخبار',
  'صوت القاهرة',
  'المعاشات',
  'قطاع الأمن',
  'القطاع الاقتصادي',
  'المجلس الأعلى',
  'القنوات المتخصصة',
  'القنوات الإقليمية',
  'رئاسة الاتحاد',
  'الأمانة العامة',
  'الشركة المصرية لمدينة الإنتاج الإعلامي',
  'الهيئة العامة للاستعلامات',
  'الشركة المصرية لمدينة الإنتاج الإعلامي EMBC',
  'الشركة المصرية للأقمار الصناعية (نايل سات)',
] as const

// أضف بيانات الأعضاء هنا في كل قطاع (sector)
const INITIAL_MEMBERS: MemberRecord[] = [
  {
    serial: '1',
    name: 'احمد محمد جاد احمد',
    nickname: 'احمد جاد',
    sector: 'قطاع التليفزيون',
    mobiles: ['01005111050', '01029955635', '01157060640'],
    notes: 'عضوية رقم ١٧١١٤',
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

export default function MembersDatabaseSection() {
  const [activeTab, setActiveTab] = useState<string>(SECTORS[0])
  const [query, setQuery] = useState('')

  const filteredMembers = useMemo(() => {
    const normalizedQuery = normalizeArabic(query)

    return INITIAL_MEMBERS.filter((member) => {
      const matchesTab = member.sector === activeTab

      if (!matchesTab) return false
      if (!normalizedQuery) return true

      const searchableText = normalizeArabic(
        [
          member.serial,
          member.name,
          member.nickname ?? '',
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
          اختر القطاع لعرض الأعضاء التابعين له والبحث السريع بالاسم أو المسلسل أو رقم الهاتف.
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
              onClick={() => setActiveTab(sector)}
            >
              {sector}
            </button>
          )
        })}
      </div>

      <div className="members-db-toolbar">
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <input
            type="search"
            className="members-db-search"
            style={{ width: '100%' }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`ابحث في ${activeTab} بالاسم أو المسلسل أو رقم الهاتف...`}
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
                  <th>الاسم</th>
                  <th>الصفة / اللقب</th>
                  <th>القطاع</th>
                  <th>اللجنة / الجهة</th>
                  <th>أرقام التواصل</th>
                  <th>ملاحظات</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member, idx) => (
                  <tr key={`${member.serial}-${member.name}-${idx}`}>
                    <td>{member.serial}</td>
                    <td>
                      <strong>{member.name}</strong>
                    </td>
                    <td>{member.nickname || '—'}</td>
                    <td>{member.sector}</td>
                    <td>{member.committee || '—'}</td>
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
                    <td>{member.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="members-db-cards">
            {filteredMembers.map((member, idx) => (
              <article className="members-db-card" key={`card-${member.serial}-${member.name}-${idx}`}>
                <div className="members-db-card-top">
                  <span className="members-db-serial">#{member.serial}</span>
                  <span className="members-db-sector-badge">{member.sector}</span>
                </div>
                <h3>{member.name}</h3>
                {member.nickname && <p className="members-db-nickname">{member.nickname}</p>}
                <dl className="members-db-meta">
                  {member.committee && (
                    <div>
                      <dt>اللجنة / الجهة</dt>
                      <dd>{member.committee}</dd>
                    </div>
                  )}
                  {member.mobiles && member.mobiles.length > 0 && (
                    <div>
                      <dt>الهاتف</dt>
                      <dd>
                        <div className="members-db-mobiles">
                          {member.mobiles.map((mobile) => (
                            <a key={mobile} href={`tel:${mobile}`}>
                              {mobile}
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
    </section>
  )
}
