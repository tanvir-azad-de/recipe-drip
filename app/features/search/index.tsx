"use client"

import React from 'react';
import SearchDrawer from '@/app/features/search/components/SearchDrawer';
import SearchMainContent from '@/app/features/search/components/SearchMainContent';
import { useSearch } from '@/app/features/search/hooks/useSearch';

const SearchFeature: React.FC = () => {
    const {
        selectedValues,
        setSelectedValues,
        data,
        loading,
        errorMsg,
        isOpen,
        toggleDrawer,
    } = useSearch();

    return (
        <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f7efe1_0%,#fff_50%,#fff_100%)] pb-12 sm:pb-16">
            <div className="px-4 pt-6 sm:px-6 sm:pt-8 md:px-8 lg:px-20 xl:px-32 2xl:px-48">
                <div className="mx-auto flex w-full max-w-[1440px] gap-6 xl:gap-8">
                    <div
                        className={`fixed inset-0 z-40 bg-primary/35 transition-opacity xl:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
                        onClick={toggleDrawer}
                        aria-hidden="true"
                    />

                    <SearchDrawer
                        isOpen={isOpen}
                        toggleDrawer={toggleDrawer}
                        selectedValues={selectedValues}
                        setSelectedValues={setSelectedValues}
                    />

                    <SearchMainContent
                        selectedValues={selectedValues}
                        setSelectedValues={setSelectedValues}
                        toggleDrawer={toggleDrawer}
                        loading={loading}
                        data={data}
                        errorMsg={errorMsg}
                    />
                </div>
            </div>
        </main>
    )
}

export default SearchFeature