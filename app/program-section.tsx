'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { electionProgram } from './program-data'

export function ProgramSection() {
  const [openAxis, setOpenAxis] = useState<string | null>(electionProgram[0]?.number ?? null)

  function toggleAxis(number: string) {
    setOpenAxis((current) => (current === number ? null : number))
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
        <div>
          <span className="kicker">{`${electionProgram.length.toLocaleString('ar-EG')} محوراً`}</span>
          <p>
            محاور عملية تلامس حياة عضو النادي وأسرته يومياً؛ من جودة الخدمات والرياضة إلى الحوكمة وتنمية الموارد والتحول الرقمي.
          </p>
        </div>
      </div>

      <div className="program-list">
        {electionProgram.map((axis) => {
          const isOpen = openAxis === axis.number

          return (
            <article
              key={axis.number}
              id={`program-${axis.number}`}
              className={isOpen ? 'program-card is-open' : 'program-card'}
            >
              <button
                type="button"
                className="program-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleAxis(axis.number)}
              >
                <span className="program-number">{axis.number}</span>
                <div className="program-title-group">
                  <h3>{axis.title}</h3>
                  <p>{axis.summary}</p>
                </div>
                <ChevronDown className="program-chevron" size={20} />
              </button>

              {isOpen && (
                <div className="program-body">
                  {axis.slogan && <p className="program-slogan">{axis.slogan}</p>}
                  <p className="program-goal">{axis.goal}</p>
                  <ul className="program-bullets">
                    {axis.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {axis.tags.length > 0 && (
                    <div className="program-tags">
                      {axis.tags.map((tag) => (
                        <span key={tag} className="program-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
