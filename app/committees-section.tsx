'use client'

import { useState } from 'react'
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
  { id: 'dev-7', name: 'لجنة الرعاية والموارد والأنشطة الداعمة', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'بحث فرص الرعاية وتنمية الموارد والأنشطة الداعمة لميزانية النادي.' },
  { id: 'dev-8', name: 'لجنة الموازنة والرقابة المالية والترشيد', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'مراجعة بنود الموازنة، دعم كفاءة الإنفاق والترشيد، والرقابة المالية.' },
  { id: 'dev-9', name: 'لجنة الشؤون القانونية والحوكمة واللوائح', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'ضبط العمل وفق اللائحة المعتمدة ودعم مبادئ الحوكمة والالتزام المؤسسي.' },
  { id: 'dev-10', name: 'لجنة المتابعة والتقييم الميداني', memberCount: 5, boardLiaison: LIAISON_LABEL, summary: 'متابعة تنفيذ الخطط والقرارات على أرض الواقع وتقييم الأداء بشكل دوري.' },
]

function CommitteeGroup({
  title,
  subtitle,
  items,
  openId,
  onToggle,
  accentColor,
}: {
  title: string
  subtitle?: string
  items: CommitteeItem[]
  openId: string | null
  onToggle: (id: string) => void
  accentColor?: string
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: 8,
          flexWrap: 'wrap',
          ...(accentColor
            ? {
                paddingBottom: 8,
                borderBottom: `2px solid ${accentColor}`,
                color: accentColor,
              }
            : {}),
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: accentColor ?? 'inherit' }}>{title}</h3>
          {subtitle && <p style={{ margin: '4px 0 0', fontSize: '0.85rem', opacity: 0.8 }}>{subtitle}</p>}
        </div>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: accentColor ?? 'inherit' }}>
          {items.length.toLocaleString('ar-EG')} لجان
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((committee, idx) => {
          const isOpen = openId === committee.id
          const regularMembersCount = Math.max(committee.memberCount - 1, 0)

          return (
            <div key={committee.id} style={{ border: '1px solid rgba(148, 163, 184, 0.3)', borderRadius: 12, overflow: 'hidden' }}>
              <button
                type="button"
                onClick={() => onToggle(committee.id)}
                aria-expanded={isOpen}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  background: 'transparent',
                  color: 'inherit',
                  textAlign: 'right',
                  cursor: 'pointer',
                  border: 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span style={{ fontWeight: 700, opacity: 0.75 }}>{String(idx + 1).padStart(2, '0')}</span>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.4 }}>{committee.name}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.85 }}>{committee.memberCount.toLocaleString('ar-EG')} أفراد</span>
                  <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
                </div>
              </button>

              {isOpen && (
                <div style={{ padding: '12px 14px 14px', borderTop: '1px solid rgba(148, 163, 184, 0.25)', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.88rem' }}>
                  <div style={{ fontWeight: 700 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Users size={16} />
                      عدد أفراد اللجنة: {committee.memberCount.toLocaleString('ar-EG')} أفراد
                    </span>
                  </div>

                  <p style={{ margin: 0, opacity: 0.85, lineHeight: 1.5 }}>{committee.summary}</p>

                  <ol style={{ margin: 0, paddingRight: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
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

  function handleToggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="section" id="committees" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <span className="kicker">لجان مشاركة الأعضاء</span>
        <h2 style={{ margin: '4px 0 0' }}>تشكيل اللجان وآلية العمل</h2>
      </div>

      <CommitteeGroup
        title="خدمة تليق بالأعضاء"
        subtitle="لجان الخدمات اليومية والرعاية والتواصل المباشر مع الأعضاء"
        items={serviceCommittees}
        openId={openId}
        onToggle={handleToggle}
      />

      <CommitteeGroup
        title="لجان تطوير النادي"
        items={developmentCommittees}
        openId={openId}
        onToggle={handleToggle}
        accentColor="#8b1e24"
      />
    </section>
  )
}
