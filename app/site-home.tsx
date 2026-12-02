'use client'

import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowLeft, Menu, Moon, Search, ShieldCheck, Sparkles, Sun, X } from 'lucide-react'
import { electionProgram } from './program-data'
import { ProgramSection } from './program-section'
import { MemberFeedback } from './member-feedback'
import { CommitteesSection } from './committees-section'
import ElectionCountdown from './ElectionCountdown'
import { committees } from '@/lib/committees'
import type { CandidateSummary, PublicSubmission } from '@/lib/submission-types'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20261113-WA0094-cI1T7SN28xna7B1I8xYzM2KAmUm1Rx.jpg'
const groupUrl = '/group-new.png'
const searchIndex = [
  { title: 'الرئيسية', detail: 'قائمة التغيير والتطوير — معاً... لنادٍ أقوى', href: '#home' },
  { title: 'الرؤية والرسالة', detail: 'نادٍ أقوى بكل أعضائه. بيئة متطورة وآمنة، تجربة تليق بالأعضاء، فرص المشاركة والإنجاز لكل الأجيال. نعمل بروح الفريق ونضع احتياجات الأعضاء في المقدمة.', href: '#vision' },
  { title: 'البرنامج الانتخابي', detail: 'الخدمات اليومية والرياضة والحوكمة وصوت العضو والأسرة والتطوير. النظافة والصيانة والمرافق والاستجابة لملاحظات الأعضاء، الفرق والأكاديميات والناشئين، الرقابة المالية وترشيد الإنفاق، المقترحات والشكاوى، الأسرة والمرأة والطفل وكبار السن وذوي الهمم وتنمية موارد النادي.', href: '#program' },
  { title: 'الجولة الانتخابية', detail: 'الحوار المباشر وأولويات الأعضاء وخطة التغيير والتطوير. نلتقي بكم ونسمع منكم ونتعرف على الأسئلة والاحتياجات.', href: '#tour' },
  { title: 'مقترحات للتطوير', detail: 'شارك فكرة أو طلباً مع إحدى اللجان، وتابع الحالة ورد القائمة عبر الموقع أو واتساب.', href: '#suggestions' },
  { title: 'طلبات الأعضاء', detail: 'متابعة حالة الطلبات وردود القائمة بعد مراجعتها.', href: '#requests' },
  { title: 'تواصل مع مرشحك', detail: 'تعرّف على أعضاء القائمة التسعة ووجّه سؤالك أو مقترحك إلى مرشح بعينه أو إلى القائمة عموماً.', href: '#candidate-contact' },
  { title: 'تواصل معنا', detail: 'التواصل مع قائمة التغيير والتطوير وصوتك مهم ومشاركتك تصنع الفرق.', href: '#contact' },
  ...committees.map((title) => ({ title, detail: 'لجان مشاركة الأعضاء', href: '#committees' })),
