const getRecipeImageSrc = (id: number, type:string | undefined): string => {
    return `${process.env.NEXT_PUBLIC_SPOONACULAR_BASE_URL_ASSETS}/recipes/${id}-312x231.${type}`
};

const getIngredientsImageSrc = (ingredientName:string | undefined): string => {
    return `${process.env.NEXT_PUBLIC_SPOONACULAR_BASE_URL_ASSETS}/cdn/ingredients_100x100/${ingredientName}`
};

export {
    getRecipeImageSrc,
    getIngredientsImageSrc
}
