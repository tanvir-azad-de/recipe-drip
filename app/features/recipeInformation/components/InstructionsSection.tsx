import React from 'react'
import { HeadingText, RegularTextHTML } from '../../../components/ui/Texts'

interface InstructionsSectionProps {
  instructions: string;
}
function InstructionsSection({instructions}:InstructionsSectionProps) {
  return (
    <section className="mt-8 rounded-2xl border border-brandColor-100 bg-white px-5 py-5 sm:px-6 sm:py-6">
      <HeadingText className="mb-4 mt-0 text-[1.7rem] xl:text-[2rem]">Instructions</HeadingText>
      <RegularTextHTML text={instructions} className="text-slate-700" />
    </section>
  )
}

export default InstructionsSection