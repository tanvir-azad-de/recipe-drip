'use client';
import React from 'react';
import ListItemIngredient from './ListItemIngredient';
import ListItemCuisine from './ListItemCuisine';
import SectionHeader from '@/app/components/shared/layout/SectionHeader';
import { IngredientDetailType } from '@/app/types/domain/recipe/ingredients';
import { CuisineType } from '@/app/types/domain/recipe/attributes';

type ListProps<T> = {
  headerText: string;
  data: T[];
  type: "ingredient" | "cuisine"
}

const List = ({ headerText, data, type }: ListProps<CuisineType | IngredientDetailType>) => {

  const renderListItem = (listObj: CuisineType | IngredientDetailType) => {
    switch (type) {
      case "ingredient":
        return <ListItemIngredient key={listObj.id} item={listObj as IngredientDetailType} />
      case "cuisine":
        return <ListItemCuisine key={listObj.id} item={listObj as CuisineType} />
      default:
        return null
    }
  }

  return (
    <div className='mt-0'>
      <SectionHeader headerText={headerText} />
      <ul className="list-none flex flex-col gap-3">
        {data.map(renderListItem)}
      </ul>
    </div>
  );
}


export default List