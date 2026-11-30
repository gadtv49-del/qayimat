'use client'

import { useEffect, useState } from 'react'
import { ChevronDown, ShieldCheck, Users } from 'lucide-react'

type CommitteeItem = {
  id: string
  name: string
  memberCount: number
  boardLiaison: string
  summary: string
}

const LIAISON_LABEL = 'عضو مجلس الإدارة المشرف (يُحدَّد من القائمة)'

const serviceCommittees: CommitteeItem[] = [
  { id: 'srv-1', name: 'لجنة الخدمات والمرافق والأمن والمظهر العام', memberCount: 7, boardLiaison: LIAISON_LABEL, summary: 'متابعة المرافق اليومية، منظومة الأمن والسلامة، والحفاظ على المظهر العام للنادي.' },
  { id: 'srv-2', name: 'لجنة الأسرة والمرأة والطفل', memberCount: 7, boardLiaison: LIAISON_LABEL, summary: 'برامج وخدمات الأسرة والمرأة والطفل وتوفير بيئة آمنة ومناسبة للجميع.' },
  { id: 'srv-3', name: 'لجنة كبار السن وذوي الهمم', memberCount: 7, boardLiaison: LIAISON_LABEL, summary: 'تيسير الحركة والخدمات والرعاية الخاصة لكبار السن وذوي الهمم داخل النادي.' },
  { id: 'srv-4', name: 'لجنة المطاعم والكافتيريات والمنافذ', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'متابعة جودة الخدمات الغذائية، الأسعار، والالتزام بالاشتراطات الصحية.' },
  { id: 'srv-5', name: 'لجنة المقترحات والشكاوى والتواصل مع الأعضاء', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'استقبال آراء ومقترحات الأعضاء ومتابعة حل الشكاوى مع الإدارات المختصة.' },
  { id: 'srv-6', name: 'لجنة العلاقات العامة والفعاليات والرحلات والمصايف', memberCount: 9, boardLiaison: LIAISON_LABEL, summary: 'تنظيم الفعاليات والاحتفالات والرحلات والمصايف وبرامج التواصل المجتمعي.' },
  { id: 'srv-7', name: 'لجنة العضوية وشؤون الأعضاء والتسويات', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'متابعة ملفات العضوية، خدمات الأعضاء، ودراسة طلبات التسويات وفق الضوابط.' },
  { id: 'srv-8', name: 'لجنة الرعاية الصحية والطبي والوقائي', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'الإسعافات الأولية، التوعية الصحية، والإجراءات الوقائية داخل النادي.' },
  { id: 'srv-9', name: 'لجنة المساجد والشؤون الدينية', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'العناية بالمساجد وتنظيم الأنشطة والندوات الدينية والثقافية المرتبطة بها.' },
]

const developmentCommittees: CommitteeItem[] = [
  { id: 'dev-1', name: 'لجنة النشاط الرياضي والفرق والأكاديميات والناشئين', memberCount: 9, boardLiaison: LIAISON_LABEL, summary: 'تنسيق خطط الفرق الرياضية والأكاديميات والناشئين ومتابعة المسابقات.' },
  { id: 'dev-2', name: 'لجنة الشباب والرياضة المجتمعية', memberCount: 7, boardLiaison: LIAISON_LABEL, summary: 'تفعيل دور الشباب والأنشطة الرياضية والاجتماعية المفتوحة لأعضاء النادي.' },
  { id: 'dev-3', name: 'لجنة صيانة الملاعب والمنشآت الرياضية', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'متابعة جاهزية الملاعب والمنشآت الرياضية وجدولة الصيانة الدورية.' },
  { id: 'dev-4', name: 'لجنة الألعاب الفردية ورواد الرياضة (الأساتذة / الماسترز)', memberCount: 7, boardLiaison: LIAISON_LABEL, summary: 'دعم الألعاب الفردية وبطولات وفئات الأساتذة والماسترز ورواد الممارسة الرياضية.' },
  { id: 'dev-5', name: 'لجنة الإعلام والتوثيق والتطوير والتحول الرقمي والمنصات', memberCount: 7, boardLiaison: LIAISON_LABEL, summary: 'إدارة المحتوى الإعلامي والتوثيق وتطوير المنصات والخدمات الرقمية للنادي.' },
  { id: 'dev-6', name: 'لجنة الثقافة والندوات والفكر', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'تنظيم الندوات الثقافية والفكرية والأنشطة المعرفية لأعضاء النادي.' },
  { id: 'dev-7', name: 'لجنة تنمية موارد النادي', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'تنمية موارد النادي وبحث فرص الرعاية وتنفيذ الأنشطة الداعمة لميزانية النادي.' },
  { id: 'dev-8', name: 'اللجنة التخطيطية والمالية', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'التخطيط المالي ومراجعة بنود الموازنة، والرقابة المالية وترشيد الإنفاق.' },
  { id: 'dev-9', name: 'اللجنة القانونية', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'متابعة الشؤون القانونية وضبط العمل وفق اللائحة المعتمدة ودعم الحوكمة واللوائح.' },
  { id: 'dev-10', name: 'لجنة تقييم الأداء ومراقبة الجودة', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'تقييم الأداء ومراقبة الجودة، والمتابعة الميدانية لتنفيذ الخطط والقرارات.' },
]

function detectDarkMode(): boolean {
  if (typeof document === 'undefined') return false

  const html = document.documentElement
  const body = document.body
  const main = document.querySelector('main')

  const themeAttrStr = [
    html.className,
    body?.className ?? '',
    main?.className ?? '',
    html.getAttribute('data-theme') ?? '',
    body?.getAttribute('data-theme') ?? '',
    main?.getAttribute('data-theme') ?? '',
  ]
    .join(' ')
    .toLowerCase()

  if (themeAttrStr.includes('dark') || themeAttrStr.includes('night')) {
    return true
  }

  if (themeAttrStr.includes('light')) {
    return false
  }

  const targetBg = main ? getComputedStyle(main).backgroundColor : getComputedStyle(body).backgroundColor
  const match = targetBg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i)
  if (match) {
    const r = Number(match[1])
    const g = Number(match[2])
    const b = Number(match[3])
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    return brightness < 128
  }

  return false
}

function useIsDarkMode() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const update = () => setIsDark(detectDarkMode())
    update()

    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'style'],
    })
    if (document.body) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class', 'data-theme', 'style'],
      })
    }
    const mainEl = document.querySelector('main')
    if (mainEl) {
      observer.observe(mainEl, {
        attributes: true,
        attributeFilter: ['class', 'data-theme', 'style'],
      })
    }

    return () => observer.disconnect()
  }, [])

  return isDark
}

function CommitteeGroup({
  title,
  subtitle,
  items,
  openId,
  onToggle,
  accentColor,
  isDark,
}: {
  title: string
  subtitle?: string
  items: CommitteeItem[]
  openId: string | null
  onToggle: (id: string) => void
  accentColor: string
  isDark: boolean
}) {
  const cardBg = isDark ? '#1e293b' : '#ffffff'
  const cardBorder = isDark ? '1px solid rgba(255, 255, 255, 0.35)' : '1px solid rgba(15, 23, 42, 0.16)'
  const primaryText = isDark ? '#ffffff' : '#0f172a'
  const secondaryText = isDark ? '#f8fafc' : '#1e293b'
  const badgeBg = isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.08)'
  const bodyBg = isDark ? '#0f172a' : '#f8fafc'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: 8,
          flexWrap: 'wrap',
          paddingBottom: 8,
          borderBottom: `2px solid ${accentColor}`,
          color: accentColor,
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: '1.18rem', fontWeight: 700, color: accentColor }}>{title}</h3>
          {subtitle && (
            <p style={{ margin: '4px 0 0', fontSize: '0.94rem', color: secondaryText, opacity: 1 }}>
              {subtitle}
            </p>
          )}
        </div>
        <span style={{ fontSize: '0.94rem', fontWeight: 700, color: accentColor }}>
          {items.length.toLocaleString('ar-EG')} لجان
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((committee, idx) => {
          const isOpen = openId === committee.id
          const regularMembersCount = Math.max(committee.memberCount - 1, 0)

          return (
            <div
              key={committee.id}
              className="committee-card"
              style={{
                backgroundColor: cardBg,
                color: primaryText,
                border: cardBorder,
                borderRadius: 12,
                overflow: 'hidden',
                opacity: 1,
              }}
            >
              <button
                type="button"
                className="committee-card-btn"
                onClick={() => onToggle(committee.id)}
                aria-expanded={isOpen}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 10,
                  padding: '13px 14px',
                  backgroundColor: cardBg,
                  color: primaryText,
                  textAlign: 'right',
                  cursor: 'pointer',
                  border: 'none',
                  opacity: 1,
                }}
              >
                <div className="committee-card-header-main">
                  <span
                    className="committee-card-num"
                    style={{
                      fontWeight: 800,
                      color: isDark ? '#ffffff' : accentColor,
                      backgroundColor: badgeBg,
                      padding: '4px 9px',
                      borderRadius: 6,
                      fontSize: '0.9rem',
                      flexShrink: 0,
                      opacity: 1,
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="committee-card-title"
                    style={{
                      fontWeight: 700,
                      fontSize: '1.02rem',
                      lineHeight: 1.5,
                      color: primaryText,
                      wordBreak: 'normal',
                      overflowWrap: 'break-word',
                      opacity: 1,
                    }}
                  >
                    {committee.name}
                  </span>
                </div>

                <div
                  className="committee-card-meta"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    flexShrink: 0,
                    color: secondaryText,
                    opacity: 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: secondaryText,
                      whiteSpace: 'nowrap',
                      opacity: 1,
                    }}
                  >
                    {committee.memberCount.toLocaleString('ar-EG')} أفراد
                  </span>
                  <ChevronDown
                    size={19}
                    style={{
                      color: primaryText,
                      flexShrink: 0,
                      opacity: 1,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </div>
              </button>

              {isOpen && (
                <div
                  className="committee-card-body"
                  style={{
                    padding: '12px 14px 14px',
                    borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid rgba(15, 23, 42, 0.14)',
                    backgroundColor: bodyBg,
                    color: primaryText,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    fontSize: '0.94rem',
                    opacity: 1,
                  }}
                >
                  <div style={{ fontWeight: 700, color: primaryText }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Users size={16} />
                      عدد أفراد اللجنة: {committee.memberCount.toLocaleString('ar-EG')} أفراد
                    </span>
                  </div>

                  <p style={{ margin: 0, color: secondaryText, lineHeight: 1.6, opacity: 1 }}>{committee.summary}</p>

                  <ol style={{ margin: 0, paddingRight: 20, display: 'flex', flexDirection: 'column', gap: 6, color: primaryText }}>
                    <li style={{ fontWeight: 700 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <ShieldCheck size={15} />
                        ١ — على رأس اللجنة (عضو مجلس الإدارة): {committee.boardLiaison}
                      </span>
                    </li>
                    <li>٢ — رئيس اللجنة</li>
                    <li>٣ — مقرر اللجنة</li>
                    {regularMembersCount > 0 && (
                      <li>
                        من ٤ إلى {committee.memberCount.toLocaleString('ar-EG')} — أعضاء اللجنة ({regularMembersCount.toLocaleString('ar-EG')} مقاعد)
                      </li>
                    )}
                  </ol>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function CommitteesSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const isDark = useIsDarkMode()

  function handleToggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id))
  }

  const serviceAccent = isDark ? '#fbbf24' : '#92400e'
  const developmentAccent = isDark ? '#fca5a5' : '#7f1d1d'

  return (
    <section
      className="section"
      id="committees"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        color: isDark ? '#ffffff' : 'inherit',
      }}
    >
      <style>{`
        #committees .committee-card-header-main {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1 1 auto;
        }
        @media (max-width: 640px) {
          #committees .committee-card-btn {
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
          }
          #committees .committee-card-header-main {
            width: 100%;
          }
          #committees .committee-card-meta {
            width: 100%;
            justify-content: space-between;
            padding-top: 6px;
            border-top: 1px dashed rgba(148, 163, 184, 0.35);
          }
        }
        .theme-dark #committees .committee-card,
        .dark #committees .committee-card,
        [data-theme="dark"] #committees .committee-card {
          background-color: #1e293b !important;
          color: #ffffff !important;
          border-color: rgba(255, 255, 255, 0.35) !important;
          opacity: 1 !important;
        }
        .theme-dark #committees .committee-card-btn,
        .dark #committees .committee-card-btn,
        [data-theme="dark"] #committees .committee-card-btn {
          background-color: #1e293b !important;
          color: #ffffff !important;
          opacity: 1 !important;
        }
        .theme-dark #committees .committee-card-num,
        .dark #committees .committee-card-num,
        [data-theme="dark"] #committees .committee-card-num {
          color: #ffffff !important;
          opacity: 1 !important;
        }
        .theme-dark #committees .committee-card-title,
        .dark #committees .committee-card-title,
        [data-theme="dark"] #committees .committee-card-title {
          color: #ffffff !important;
          opacity: 1 !important;
        }
        .theme-dark #committees .committee-card-meta,
        .theme-dark #committees .committee-card-meta span,
        .dark #committees .committee-card-meta,
        .dark #committees .committee-card-meta span,
        [data-theme="dark"] #committees .committee-card-meta,
        [data-theme="dark"] #committees .committee-card-meta span {
          color: #f8fafc !important;
          opacity: 1 !important;
        }
        .theme-dark #committees .committee-card-body,
        .dark #committees .committee-card-body,
        [data-theme="dark"] #committees .committee-card-body {
          background-color: #0f172a !important;
          color: #ffffff !important;
          opacity: 1 !important;
        }
      `}</style>

      <div>
        <span className="kicker" style={{ color: isDark ? '#f3d078' : undefined, opacity: 1 }}>
          لجان مشاركة الأعضاء
        </span>
        <h2 style={{ margin: '4px 0 0', color: isDark ? '#ffffff' : 'inherit', opacity: 1 }}>
          تشكيل اللجان وآلية العمل
        </h2>
      </div>

      <CommitteeGroup
        title="خدمة تليق بالأعضاء"
        subtitle="لجان الخدمات اليومية والرعاية والتواصل المباشر مع الأعضاء"
        items={serviceCommittees}
        openId={openId}
        onToggle={handleToggle}
        accentColor={serviceAccent}
        isDark={isDark}
      />

      <CommitteeGroup
        title="لجان تطوير النادي"
        items={developmentCommittees}
        openId={openId}
        onToggle={handleToggle}
        accentColor={developmentAccent}
        isDark={isDark}
      />
    </section>
  )
}
