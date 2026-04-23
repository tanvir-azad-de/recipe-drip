import React from 'react'
import { HeadingText, RegularTextHTML } from '../../../components/ui/Texts'
interface SummarySectionProps {
  summary: string;
}
function SummarySection({ summary }: SummarySectionProps) {
  return (
    <section className="mt-2 rounded-2xl bg-primary-light/60 px-5 py-5 sm:px-6 sm:py-6">
      <HeadingText className="mb-4 mt-0 text-[1.7rem] xl:text-[2rem]">Summary</HeadingText>
      <RegularTextHTML text={summary} className="text-slate-700" />
    </section>
  )
}

export default SummarySection