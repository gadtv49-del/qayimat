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
  { id: 'dev-4', name: 'لجنة الألعاب الفردية ورواد الرياضة (الأساتذة / الماسترز)', memberCount: 7,
