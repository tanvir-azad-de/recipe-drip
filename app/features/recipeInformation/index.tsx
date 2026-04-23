"use client";

import React from "react";
import { useParams } from "next/navigation";
import useRecipeDetails from "@/app/features/recipeInformation/hooks/useRecipeDetails";
import useSimilarRecipes from "@/app/features/recipeInformation/hooks/useSimilarRecipes";
import RecipeDetailsSection from "@/app/features/recipeInformation/components/RecipeDetailsSection";
import SimilarRecipesSection from "@/app/features/recipeInformation/components/SimilarRecipesSection";
import useSaveRecipe from "./hooks/useSaveRecipe";

type ParamsType = {
  slug: string;
  id?: string;
};

function RecipeInformation() {
  const params = useParams<ParamsType>();

  const { state: recipeDetails } = useRecipeDetails(params.slug);
  const { state: isRecipeSaved, toggleState: toggleRecipeSave } = useSaveRecipe(
    params.slug,
  );
  const {
    similarRecipes,
    error: similarError,
    loading,
  } = useSimilarRecipes(params.slug);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-neutral/40 to-white">
      <div className="px-4 py-6 sm:px-6 md:px-8 lg:px-20 xl:px-32 2xl:px-48 md:py-8 xl:py-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 xl:flex-row xl:items-start xl:gap-10">
          <RecipeDetailsSection
            recipeDetails={recipeDetails.data}
            saved={isRecipeSaved.data}
            handleSave={toggleRecipeSave}
            errorMessage={recipeDetails.errorMessage}
          />
          <SimilarRecipesSection
            loading={loading}
            similarRecipes={similarRecipes}
            errorMsg={similarError}
          />
        </div>
      </div>
    </main>
  );
}

export default RecipeInformation;
