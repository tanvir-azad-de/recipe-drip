import React from 'react'
import { HeadingText } from '../../../components/ui/Texts'
import { Button } from '../../../components/ui/Button'
import { SearchFilterTypes } from '@/app/types/search/filters';
import SearchFilters from './SearchFilters';
import { defaultSelectedValues } from '@/app/features/search/constants/defaultSelectedValues';

interface SearchDrawerProps {
    selectedValues: SearchFilterTypes;
    isOpen: boolean;
    toggleDrawer: ()=>void;
    setSelectedValues: React.Dispatch<React.SetStateAction<SearchFilterTypes>>
}
function SearchDrawer({selectedValues,setSelectedValues, isOpen, toggleDrawer}: SearchDrawerProps) {
  return (
    <aside
      className={`fixed left-0 top-0 z-50 h-screen w-[88vw] max-w-[420px] overflow-y-auto border-r border-brandColor-100 bg-white p-4 shadow-card transition-transform duration-300 sm:p-6 xl:sticky xl:top-24 xl:z-0 xl:h-[calc(100vh-7.5rem)] xl:w-[360px] xl:max-w-none xl:rounded-[28px] xl:border xl:bg-white/95 xl:p-6 xl:shadow-card ${isOpen ? 'translate-x-0' : '-translate-x-full'} xl:translate-x-0`}
    >
      <div className='mb-5 flex items-center justify-between border-b border-brandColor-100 pb-4'>
        <div>
          <div className='mb-1 font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-brandColor'>
            Refine results
          </div>
          <HeadingText className='mb-0'>Filters</HeadingText>
        </div>
        <button
          onClick={toggleDrawer}
          className='rounded-full border border-brandColor-200 px-3 py-1 font-montserrat text-xs font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-brandColor xl:hidden'
        >
          Close
        </button>
      </div>

      <SearchFilters selectedValues={selectedValues} setSelectedValues={setSelectedValues} />

      <div className='mt-4 flex flex-col gap-3 border-t border-brandColor-100 pt-4'>
        <button
          onClick={() => setSelectedValues(defaultSelectedValues)}
          className='inline-flex w-full items-center justify-center rounded-full border border-brandColor-200 px-4 py-2.5 font-montserrat text-xs font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:border-brandColor hover:text-brandColor'
        >
          Reset filters
        </button>
        <Button className={`w-full text-white font-bold ${isOpen ? "" : "hidden"}`} onClick={toggleDrawer}>Save & Close</Button>
      </div>
    </aside>
  )
}

export default SearchDrawer