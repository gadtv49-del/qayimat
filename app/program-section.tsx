'use client'

import { useState } from 'react'
import { ArrowUpLeft, ChevronDown, ChevronUp, Sparkles } from 'lucide-react'
import { electionProgram } from './program-data'

export function ProgramSection() {
  const [selectedNumber, setSelectedNumber] = useState<string | null>(
    electionProgram[0]?.number ?? null
  )

  const selectedIndex = selectedNumber
    ? electionProgram.findIndex((axis) => axis.number === selectedNumber)
    : -1

  const selectedAxis = selectedIndex >= 0 ? electionProgram[selectedIndex] : null

  function handleSelectAxis(number: string) {
    const nextNumber = selectedNumber === number ? null : number
    setSelectedNumber(nextNumber)

    if (nextNumber) {
      requestAnimationFrame(() => {
        const target = document.getElementById(`program-detail-${nextNumber}`)
        target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      })
    }
  }

  function handleStepAxis(step: -1 | 1) {
    if (selectedIndex < 0) return
    const nextIndex = selectedIndex + step
    if (nextIndex >= 0 && nextIndex < electionProgram.length) {
      const nextNumber = electionProgram[nextIndex].number
      setSelectedNumber(nextNumber)
      requestAnimationFrame(() => {
        const target = document.getElementById(`program-detail-${nextNumber}`)
        target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      })
    }
  }

  return (
    <section className="section program-section" id="program">
      <div className="section-heading">
        <div>
          <span className="kicker">خطة واضحة وقابلة للتنفيذ</span>
          <h2>
            البرنامج الانتخابي:
            <br />
            <em>أولويات الأعضاء أولاً.</em>
          </h2>
        </div>
        <p>
          محاور عملية تلامس حياة عضو النادي وأسرته يومياً؛ من جودة الخدمات والرياضة إلى الحوكمة وتنمية الموارد والتحول الرقمي.
        </p>
      </div>

      <div className="program-list-heading">
        <div>
          <span className="kicker">البرنامج بالتفصيل</span>
          <h3>اختر أحد المحاور</h3>
        </div>
        <span className="program-total">
          {`${electionProgram.length.toLocaleString('ar-EG')} محوراً`}
        </span>
      </div>

      <ul className="program-axis-list">
        {electionProgram.map((axis) => {
          const isCurrent = selectedNumber === axis.number

          return (
            <li key={axis.number} id={`program-${axis.number}`}>
              <a
                href={`#program-detail-${axis.number}`}
                aria-current={isCurrent ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  handleSelectAxis(axis.number)
                }}
              >
                <span className="axis-number">{axis.number}</span>
                <span className="axis-copy">
                  <strong>{axis.title}</strong>
                  <small>{axis.summary}</small>
                </span>
                <ArrowUpLeft className="axis-open-icon" size={18} />
              </a>
            </li>
          )
        })}
      </ul>

      {selectedAxis && (
        <div
          id={`program-detail-${selectedAxis.number}`}
          className="program-detail"
        >
          <div className="program-detail-top">
            <span className="program-detail-index">
              {`المحور ${selectedAxis.number} من ${String(electionProgram.length).padStart(2, '0')}`}
            </span>
            <button
              type="button"
              className="program-back"
              onClick={() => setSelectedNumber(null)}
            >
              إغلاق التفاصيل
            </button>
          </div>

          <div className="program-detail-heading">
            <span className="program-detail-number">{selectedAxis.number}</span>
            <div>
              <span className="kicker">{selectedAxis.shortTitle}</span>
              <h3>{selectedAxis.title}</h3>
              {selectedAxis.slogan && (
                <p className="program-slogan">{selectedAxis.slogan}</p>
              )}
            </div>
          </div>

          <div className="program-goal">
            <span>الهدف</span>
            <p>{selectedAxis.goal}</p>
          </div>

          <div className="program-explanation">
            <div className="program-explanation-label">
              <Sparkles size={16} />
              <span>أبرز التحركات والخطوات التنفيذية</span>
            </div>
            <ul>
              {selectedAxis.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>

          {selectedAxis.tags.length > 0 && (
            <div className="program-tags">
              {selectedAxis.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}

          <div className="program-detail-nav">
            <button
              type="button"
              disabled={selectedIndex <= 0}
              onClick={() => handleStepAxis(-1)}
            >
              <ChevronUp size={16} />
              <span>المحور السابق</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedNumber(null)}
            >
              <span>إخفاء</span>
            </button>

            <button
              type="button"
              disabled={selectedIndex >= electionProgram.length - 1}
              onClick={() => handleStepAxis(1)}
            >
              <span>المحور التالي</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
