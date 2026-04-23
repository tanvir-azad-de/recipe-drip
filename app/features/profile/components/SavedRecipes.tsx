"use client";

import { gridClasses } from "@/app/styles/gridClasses";
import Grid from "@/app/components/shared/data-display/grid/Grid";
import useSavedRecipes from "../hooks/useSavedRecipes";

const SavedRecipes = () => {
  const {recipes, loading, errorMsg} = useSavedRecipes()

  return (
    <section className="order-2 w-full xl:order-1">
      <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-5 shadow-card sm:p-6 xl:p-8">
        <Grid
          errorMsg={errorMsg}
          type="recipe"
          loading={loading}
          headerText="Your Saved Recipes"
          data={recipes}
          cssClass={gridClasses.recipes}
          minDisplayItems={100}
        />
      </div>
    </section>
  );
};

export default SavedRecipes;
