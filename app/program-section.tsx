'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, List, RotateCcw } from 'lucide-react'
import { electionProgram } from './program-data'
import MyBookingsSection from './my-bookings-section'

function axisFromHash() {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(/^#program-(.+)$/)
  return match ? match[1] : null
}

function isAxisThree(number?: string) {
  if (!number) return false
  const normalized = number.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
  return normalized === '03' || normalized === '3'
}

export function ProgramSection() {
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null)
  const selectedAxis = electionProgram.find((axis) => axis.number === selectedNumber)

  useEffect(() => {
    const syncFromHash = () => setSelectedNumber(axisFromHash())
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    if (!selectedNumber) return
    window.requestAnimationFrame(() => document.getElementById('program-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [selectedNumber])

  function returnToList() {
    setSelectedNumber(null)
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#program`)
    window.requestAnimationFrame(() => document.getElementById('program-axis-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  function moveToAxis(number: string) {
    const target = electionProgram.find((axis) => axis.number === number)
    if (!target) return
    setSelectedNumber(target.number)
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}#program-${target.number}`)
  }

  const selectedIndex = selectedAxis ? electionProgram.findIndex((axis) => axis.number === selectedAxis.number) : -1

  return (
    <section className="section program-section" id="program">
      <div className="section-heading"><div><span className="kicker">برنامج قائمة التغيير والتطوير الانتخابي الشامل</span><h2>خمسة عشر محوراً،<br /><em>خطة متكاملة للنادي.</em></h2></div><p>برنامج متوازن يجمع بين الثقافة والرياضة، ويرتقي بالخدمات والبنية التحتية، ويستثمر الروابط المهنية لخدمة الأعضاء وأسرهم. اختر محوراً لقراءة هدفه وتفاصيله الكاملة.</p></div>
      <div className="program-overview" aria-label="مجموعات محاور البرنامج">
        {[
          { title: 'رياضة وبنية تحتية', range: 'المحاور ٠١ إلى ٠٢', axes: 'الرياضة والبطولات، المرافق والإنشاءات' },
          { title: 'خدمات ومجتمع', range: 'المحاور ٠٣ إلى ٠٥', axes: 'جودة الحياة، الخدمات الحكومية، العلاقات العامة' },
          { title: 'إعلام وثقافة وصحة', range: 'المحاور ٠٦ إلى ٠٨', axes: 'الروابط المهنية، الثقافة، الرعاية الصحية' },
          { title: 'مستقبل شامل ومستدام', range: 'المحاور ٠٩ إلى ١٥', axes: 'التقنية، الشباب، الأسرة، الدمج، الحوكمة والاستدامة' },
        ].map((group) => <article className="program-overview-card" key={group.title}><span>{group.range}</span><h3>{group.title}</h3><p>{group.axes}</p></article>)}
      </div>
      <div className="program-list-heading"><div><span className="kicker">البرنامج بالتفصيل</span><h3>اختر أحد المحاور</h3></div><span className="program-total">١٥ محوراً</span></div>
      <ol className="program-axis-list" id="program-axis-list" aria-label="المحاور الخمسة عشر للبرنامج الانتخابي">
        {electionProgram.map((axis) => <li key={axis.number} id={`program-${axis.number}`}>
          <a href={`#program-${axis.number}`} aria-current={selectedNumber === axis.number ? 'true' : undefined} onClick={() => setSelectedNumber(axis.number)}>
            <span className="axis-number">{axis.number}</span><span className="axis-copy"><strong>{axis.title}</strong><small>{axis.summary}</small></span><ArrowUpRight className="axis-open-icon" size={19} aria-hidden="true" />
          </a>
        </li>)}
      </ol>
      {selectedAxis && <article className="program-detail" id="program-detail" aria-live="polite" aria-labelledby="program-detail-title">
        <div className="program-detail-top"><button className="program-back" type="button" onClick={returnToList}><List size={17} /> العودة إلى المحاور</button><span className="program-detail-index">المحور {selectedAxis.number} من ١٥</span></div>
        <div className="program-detail-heading"><span className="program-detail-number">{selectedAxis.number}</span><div><span className="kicker">البرنامج الانتخابي الشامل · أحمد جاد</span><h3 id="program-detail-title">{selectedAxis.title}</h3>{selectedAxis.slogan && <p className="program-slogan">«{selectedAxis.slogan}»</p>}</div></div>
        <div className="program-goal"><span>الهدف</span><p>{selectedAxis.goal}</p></div>
        <div className="program-explanation"><span className="program-explanation-label"><ChevronDown size={17} /> الشرح التفصيلي</span><p>نحوّل هذا المحور إلى خدمة عملية ملموسة ترفع جودة الحياة داخل النادي، وتدعم الأعضاء وأسرهم، وتضمن تطويراً مستداماً وشفافاً.</p><ul>{selectedAxis.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>
        <div className="program-tags" aria-label="كلمات مرتبطة بهذا المحور">{selectedAxis.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {isAxisThree(selectedAxis.number) && <MyBookingsSection />}
        <nav className="program-detail-nav" aria-label="التنقل بين محاور البرنامج">
          <button type="button" onClick={() => moveToAxis(electionProgram[(selectedIndex + electionProgram.length - 1) % electionProgram.length].number)}><ArrowRight size={17} /><span>المحور السابق</span></button>
          <button type="button" onClick={returnToList}><RotateCcw size={16} /><span>كل المحاور</span></button>
          <button type="button" onClick={() => moveToAxis(electionProgram[(selectedIndex + 1) % electionProgram.length].number)}><span>المحور التالي</span><ArrowLeft size={17} /></button>
        </nav>
      </article>}
      <div className="program-note"><span className="note-star">✳</span><p>نبدأ بالاستماع، نحدد الأولويات مع الأعضاء، ثم نتابع التنفيذ ونعلن ما تحقق بكل وضوح.</p><a href="#suggestions">أرسل مقترحك <ArrowLeft size={16} /></a></div>
    </section>
  )
}
