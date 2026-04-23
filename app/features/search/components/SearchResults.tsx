import { gridClasses } from '@/app/styles/gridClasses'
import React from 'react'
import { Recipe } from '@/app/types/domain/recipe/recipe'
import Grid from '@/app/components/shared/data-display/grid/Grid';

interface SearchResultsProps {
  isVisible: boolean;
  loading: boolean;
  data: Recipe[];
  errorMsg: string | null;
}
function SearchResults({ isVisible, loading, data, errorMsg }: SearchResultsProps) {
  return (
    <>
      {isVisible &&
        <div className='mt-6 rounded-2xl border border-brandColor-100 bg-white p-4 sm:p-5'>
          <Grid 
          errorMsg={errorMsg}
          type='recipe' 
          loading={loading} 
          headerText="Search Results" 
          data={data} 
          cssClass={gridClasses.recipes} 
          minDisplayItems={9} />
        </div>
      }

      {!isVisible &&
        <div className='mt-6 rounded-2xl border border-dashed border-brandColor-200 bg-brandColor-50/30 p-8 text-center'>
          <p className='font-montserrat text-xs font-semibold uppercase tracking-[0.2em] text-brandColor'>
            Ready when you are
          </p>
          <p className='mt-2 font-gentiumPlus text-lg text-slate-600'>
            Enter a keyword to start searching and use filters to narrow the list.
          </p>
        </div>
      }
    </>
  )
}

export default SearchResults