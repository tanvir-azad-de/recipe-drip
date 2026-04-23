import React from 'react'
import RecipeTitleAndAuthor from './RecipeTitleAndAuthor'
import { Image } from '../../../components/ui/Image'
import SaveRecipeSection from './SaveRecipeSection'
import SummarySection from './SummarySection'
import InstructionsSection from './InstructionsSection'
import IngredientsSection from './IngredientsSection'
import DietSection from './DietSection'
import { RecipeDetails } from '@/app/types/domain/recipe/recipe'
import { NotificationBlock } from '@/app/components/ui/NotificationBlock'
interface RecipeDetailsSectionProps {
    recipeDetails: RecipeDetails | undefined;
    saved: boolean | undefined;
    handleSave: () => void;
    errorMessage: string | undefined;
}
function RecipeDetailsSection({ recipeDetails, saved, handleSave, errorMessage }: RecipeDetailsSectionProps) {
    if (recipeDetails) {
        return (
            <section className="w-full xl:w-[min(68%,860px)]">
                <div className="overflow-hidden rounded-[28px] border border-brandColor-100 bg-white shadow-card">
                    <div className="border-b border-brandColor-100 px-5 pb-6 pt-6 sm:px-7 sm:pb-7 sm:pt-7 lg:px-10">
                        <RecipeTitleAndAuthor title={recipeDetails.title} creditsText={recipeDetails.creditsText} />
                        <Image size='banner' imageSrc={recipeDetails.image} className="mt-6 rounded-2xl bg-primary-light" alt={recipeDetails.title} />
                        <SaveRecipeSection saved={saved} handleSave={handleSave} />
                    </div>
                    <div className="px-5 py-6 sm:px-7 sm:py-7 lg:px-10">
                        <SummarySection summary={recipeDetails.summary} />
                        {recipeDetails.instructions && recipeDetails.instructions.length > 0 && (
                            <InstructionsSection instructions={recipeDetails.instructions} />
                        )}
                        <div className='mt-8 flex w-full flex-col gap-8 xl:flex-row xl:items-start'>
                            <IngredientsSection extendedIngredients={recipeDetails.extendedIngredients} />
                            <DietSection
                                dairyFree={recipeDetails.dairyFree}
                                glutenFree={recipeDetails.glutenFree}
                                vegan={recipeDetails.vegan}
                                vegetarian={recipeDetails.vegetarian}
                            />
                        </div>
                    </div>
                </div>
            </section>

        )
    } else if (errorMessage) {
        return <NotificationBlock type="error" message={errorMessage} />
    } else {
        return null
    }

}

export default RecipeDetailsSection