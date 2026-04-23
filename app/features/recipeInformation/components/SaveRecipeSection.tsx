import React from 'react'
import { RegularText } from '../../../components/ui/Texts'
interface SaveRecipeSectionProps{
    saved: boolean | undefined;
    handleSave: ()=>void;
}
function SaveRecipeSection({ saved, handleSave }: SaveRecipeSectionProps) {
    return (
        <div className="mt-6 rounded-2xl border border-brandColor-100 bg-gradient-to-r from-brandColor-50 to-primary-light px-4 py-4 sm:px-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                    <RegularText className="font-montserrat text-xs font-semibold uppercase tracking-[0.18em] text-brandColor">
                        Save this recipe
                    </RegularText>
                    <RegularText className="text-slate-600">
                        {saved
                            ? "This recipe is already in your profile collection."
                            : "Keep this one handy for the next time you want to cook it."}
                    </RegularText>
                </div>
                <button
                    onClick={handleSave}
                    className={`${saved ? "border-slate-300 bg-white text-primary hover:border-slate-400" : "border-brandColor bg-brandColor text-white hover:bg-brandColor-900"} inline-flex min-w-[170px] items-center justify-center rounded-full border px-5 py-3 font-montserrat text-sm font-semibold uppercase tracking-[0.14em] transition-colors`}
                >
                    {saved ? "Saved" : "Save Recipe"}
                </button>
            </div>
            <RegularText className="mt-3 text-sm text-slate-500">
                {saved
                    ? "You can remove it any time from your profile."
                    : "Liked it? Add it now so it is easy to find later."}
            </RegularText>
        </div>
    )
}

export default SaveRecipeSection