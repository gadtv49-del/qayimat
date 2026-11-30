'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, MessageCircle, Send } from 'lucide-react'
import { createSubmission } from './actions/submissions'
import type { CandidateSummary, PublicSubmission, SubmissionKind } from '@/lib/submission-types'

const statusLabels = {
  under_review: 'قيد المراجعة',
  viewed: 'تم الاطلاع',
  in_progress: 'قيد التنفيذ',
  replied: 'تم الرد',
} as const

const channels = [
  { label: 'واتساب ١', phone: '201005111050' },
  { label: 'واتساب ٢', phone: '201029955635' },
  { label: 'واتساب ٣', phone: '201175060640' },
]

const candidateRoster = [
  { fullName: 'محمد الهوبي', title: 'رئيس مجلس الإدارة' },
  { fullName: 'أحمد هيبة', title: 'نائب رئيس مجلس الإدارة' },
  { fullName: 'سيد دياب', title: 'أمين الصندوق' },
  { fullName: 'محمد طارق', title: 'عضو' },
  { fullName: 'حسام سمير', title: 'عضو' },
  { fullName: 'ياسين الفقي', title: 'عضو' },
  { fullName: 'احمد جاد', title: 'عضو' },
  { fullName: 'حسن بهي', title: 'عضو' },
  { fullName: 'محمد فاروق', title: 'عضو' },
]

type MemberFeedbackProps = {
  committees: string[]
  initialSubmissions: PublicSubmission[]
  candidates: CandidateSummary[]
}

const candidateImages: Record<string, string> = {
  'محمد الهوبي': '/mohamed-elhoby.jpg',
  'أحمد هيبة': '/ahmed-heba.jpg',
  'سيد دياب': '/sayed-diab.jpg',
  'محمد طارق': '/mohamed-tarek.jpg',
  'حسام سمير': '/hossam-samir.jpg',
  'ياسين الفقي': '/yassin-elfeky.jpg',
  'احمد جاد': '/ahmed-gad.jpg',
  'حسن بهي': '/hassan-bahy.jpg',
  'محمد فاروق': '/mohamed-farouk.jpg',
}

type CandidateContact = {
  phones?: string[];
  email?: string;
};

const toWhatsappNumber = (rawPhone: string): string => {
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("20")) return digits;
  if (digits.startsWith("0")) return `20${digits.slice(1)}`;
  return `20${digits}`;
};

const normalizeArabicName = (value?: string | null): string =>
  (value ?? '')
    .trim()
    
