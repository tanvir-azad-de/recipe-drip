import React from 'react'
import { HeadingText } from '../../../components/ui/Texts'
import { SearchFilterTypes } from '@/app/types/search/filters';
import { Recipe } from '@/app/types/domain/recipe/recipe';
import SearchInputBar from './SearchInputBar';
import SearchResults from './SearchResults';

interface SearchMainContentProps {
  toggleDrawer: () => void;
  selectedValues: SearchFilterTypes;
  loading: boolean;
  setSelectedValues: React.Dispatch<React.SetStateAction<SearchFilterTypes>>
  data: Recipe[];
  errorMsg: string | null;
}

function SearchMainContent({ toggleDrawer, selectedValues, loading, setSelectedValues, data, errorMsg }: SearchMainContentProps) {
  return (
    <section className="w-full min-w-0 rounded-[28px] border border-brandColor-100 bg-white/95 p-4 shadow-card sm:p-6 xl:min-h-[calc(100vh-7.5rem)] xl:flex-1 xl:p-8">
      <div className='mb-5 border-b border-brandColor-100 pb-5'>
        <div className='mb-1 font-montserrat text-xs font-semibold uppercase tracking-[0.24em] text-brandColor'>
          Search recipes
        </div>
        <HeadingText className='mb-2'>Find what you feel like eating</HeadingText>
      </div>

      <SearchInputBar
        toggleDrawer={toggleDrawer}
        selectedValues={selectedValues}
        setSelectedValues={setSelectedValues}
      />

      <SearchResults
        loading={loading}
        errorMsg={errorMsg}
        isVisible={selectedValues.query.length > 0}
        data={data}
      />
    </section>
  )
}

export default SearchMainContent