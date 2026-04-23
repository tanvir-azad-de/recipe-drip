import React from 'react';

function HomeHeroIntro() {
  return (
    <div className="mx-auto mt-2 max-w-3xl text-center sm:mt-4">
      <p className="font-montserrat text-xs font-semibold uppercase tracking-[0.28em] text-brandColor">
        Discover your next favorite dish
      </p>
      <h1 className="mt-3 font-gentiumPlus text-[2rem] font-bold leading-tight text-primary sm:mt-4 sm:text-5xl xl:text-6xl">
        Browse curated ideas for how you want to cook tonight.
      </h1>
      <p className="mx-auto mt-3 max-w-2xl font-gentiumPlus text-base leading-7 text-slate-600 sm:mt-4 sm:text-xl sm:leading-8">
        Explore popular recipes, browse by diet or cuisine, and jump into collections that feel polished instead of overwhelming.
      </p>
    </div>
  );
}

export default HomeHeroIntro;