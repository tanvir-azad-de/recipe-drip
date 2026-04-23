import React from 'react'
import { RegularText, SubHeadingText } from '../../../components/ui/Texts'

interface RecipeTitleAndAuthorProps{
  title: string;
  creditsText: string;
}
function RecipeTitleAndAuthor({title, creditsText}: RecipeTitleAndAuthorProps) {
  return (
    <div className="space-y-3">
      <div className="inline-flex items-center rounded-full bg-brandColor-100 px-3 py-1 text-xs font-montserrat font-semibold uppercase tracking-[0.2em] text-brandColor">
        Recipe spotlight
      </div>
      <SubHeadingText className="mt-0 text-3xl leading-tight sm:text-4xl xl:text-[2.7rem]">{title}</SubHeadingText>
      <RegularText className="text-base text-slate-600">{`By ${creditsText}`}</RegularText>
    </div>
  )
}

export default RecipeTitleAndAuthor