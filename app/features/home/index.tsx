import React from 'react';
import CuisinesSection from './components/CuisinesSection';
import TrendingRecipesSection from './components/TrendingRecipesSection';
import MealTypesSection from './components/MealTypesSection';
import DietsSection from './components/DietsSection';
import HomeHeroIntro from './components/HomeHeroIntro';

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f7efe1_0%,#fff_48%,#fff_100%)] pb-12 sm:pb-16">
      <div className="px-4 sm:px-6 md:px-8 lg:px-20 xl:px-32 2xl:px-48">
        <div className="mx-auto max-w-[1440px]">
          <section className="px-4 pb-7 pt-4 sm:px-8 sm:pb-8 sm:pt-6 xl:px-12 xl:pb-10 xl:pt-8">
            <HomeHeroIntro />
          </section>

          <section className='mt-6 sm:mt-8 md:mt-10'>
            <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-5 shadow-card sm:p-6 xl:p-8">
              <DietsSection />
            </div>
          </section>

          <section className='mt-6 sm:mt-8 md:mt-10 xl:mt-12'>
            <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-5 shadow-card sm:p-6 xl:p-8">
              <MealTypesSection />
            </div>
          </section>

          <section className='mt-6 sm:mt-8 md:mt-10 xl:mt-12'>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.9fr)_minmax(320px,1fr)]">
              <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-5 shadow-card sm:p-6 xl:p-8">
                <TrendingRecipesSection />
              </div>
              <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-5 shadow-card sm:p-6 xl:p-8">
                <CuisinesSection />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

