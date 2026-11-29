'use client'

import { useEffect, useState } from 'react'

const ELECTION_TARGET = new Date('2026-12-29T09:00:00+02:00').getTime()

function getTimeRemaining() {
  const diff = ELECTION_TARGET - Date.now()

  if (diff <= 0) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function ElectionCountdown() {
  const [mounted, setMounted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  return (
    <section className="election-countdown-bar" dir="rtl" aria-label="العد التنازلي لموعد الانتخابات">
      <div className="election-countdown-inner">
        <div className="election-countdown-info">
          <span className="election-kicker">موعد الانتخابات — نادي الإعلاميين الرياضي</span>
          <h3>
            {timeLeft.finished
              ? 'انطلقت انتخابات نادي الإعلاميين الرياضي اليوم'
              : 'العد التنازلي ليوم الانتخابات: الثلاثاء ٢٩ ديسمبر ٢٠٢٦'}
          </h3>
        </div>

        {!timeLeft.finished && (
          <div className="election-boxes" role="timer">
            <div className="election-box is-days">
              <strong>{timeLeft.days}</strong>
              <span>يوم</span>
            </div>
            <div className="election-box">
              <strong>{String(timeLeft.hours).padStart(2, '0')}</strong>
              <span>ساعة</span>
            </div>
            <div className="election-box">
              <strong>{String(timeLeft.minutes).padStart(2, '0')}</strong>
              <span>دقيقة</span>
            </div>
            <div className="election-box">
              <strong>{String(timeLeft.seconds).padStart(2, '0')}</strong>
              <span>ثانية</span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
