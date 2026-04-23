import { gridClasses } from '@/app/styles/gridClasses'
import React from 'react'
import { Recipe } from '@/app/types/domain/recipe/recipe'
import Grid from '@/app/components/shared/data-display/grid/Grid';
interface SimilarRecipesSectionProps {
  similarRecipes: Recipe[],
  loading: boolean;
  errorMsg: string | null;
}
function SimilarRecipesSection({ similarRecipes, errorMsg, loading }: SimilarRecipesSectionProps) {
  return (
    <aside className="w-full xl:w-[32%] xl:min-w-[320px]">
      <div className="rounded-[28px] border border-brandColor-100 bg-white p-5 shadow-card xl:sticky xl:top-24 sm:p-6">
        <Grid
          errorMsg={errorMsg}
          type="recipe"
          loading={loading}
          headerText="Similar Recipes"
          data={similarRecipes}
          cssClass={gridClasses.recipesSmallGrid}
          minDisplayItems={4}
        />
      </div>
    </aside>
  )
}

export default SimilarRecipesSection