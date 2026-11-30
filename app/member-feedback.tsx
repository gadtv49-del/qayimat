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
    .replace(/[أإآ]/g, 'ا')
    .replace(/\s+/g, ' ');

const candidateContacts: Record<string, CandidateContact> = {
  "ياسين الفقي": {
    phones: ["01006044199"],
    email: "yasso.elfeky@gmail.com",
  },
  "احمد جاد": {
    phones: ["01005111050", "01029955635", "01157060640"],
    email: "gadtv49@gmail.com",
  },
  "محمد الهوبي": {
    phones: ["01013943473", "01222911783"],
  },
  "أحمد هيبة": {
    phones: ["01118881744"],
  },
  "سيد دياب": {
    phones: ["01002719978"],
  },
  "حسام سمير": {
    phones: ["01002453592"],
  },
  "محمد فاروق": {
    phones: ["01007818579"],
  },
  "حسن بهي": {
    phones: [],
  },
  "محمد طارق": {
    phones: ["01050755572", "01205745684"],
  },
};

export function MemberFeedback({ committees, initialSubmissions, candidates }: MemberFeedbackProps) {
  const router = useRouter()
  const submissions = initialSubmissions
  const [kind, setKind] = useState<SubmissionKind>('suggestion')
  const [department, setDepartment] = useState('')
  const [candidateUserId, setCandidateUserId] = useState('')
  const [selectedRosterName, setSelectedRosterName] = useState('')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [details, setDetails] = useState('')
  const [website, setWebsite] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const selectedCandidate = candidates.find((candidate) => candidate.userId === candidateUserId)

  const rosterCandidates = candidateRoster.map((member) => {
    const normalizedMemberName = normalizeArabicName(member.fullName)
    const account = candidates.find(
      (candidate) => normalizeArabicName(candidate.fullName) === normalizedMemberName
    )
    const memberSubmissions = submissions.filter(
      (item) => normalizeArabicName(item.candidateName) === normalizedMemberName
    )
    return {
      ...member,
      account,
      memberSubmissions,
    }
  })

  const activeTargetLabel = selectedCandidate?.fullName || selectedRosterName
  const whatsappTargets = selectedCandidate
    ? [{ label: selectedCandidate.fullName, phone: selectedCandidate.whatsapp }]
    : channels.slice(0, 2)

  function handleSelectCandidate(memberFullName: string, accountUserId?: string) {
    setSelectedRosterName(memberFullName)
    setCandidateUserId(accountUserId ?? '')
    const formElement = document.getElementById('suggestion-form-anchor')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleSelectGeneral()
