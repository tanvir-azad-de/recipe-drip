"use client"

import { NotificationBlock } from "@/app/components/ui/NotificationBlock";
import ProfileSection from "./components/ProfileSection";
import SavedRecipes from "./components/SavedRecipes";
import { useAuth } from '@/app/contexts/UserContext';

export default function Profile() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f7efe1_0%,#fff_48%,#fff_100%)] px-4 py-8 sm:px-6 md:px-8 lg:px-20 xl:px-32 2xl:px-48">
        <div className="mx-auto max-w-[1440px]">
          <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-6 shadow-card sm:p-8">
            <NotificationBlock type='info' message="Checking if you are signed in..." />
          </div>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f7efe1_0%,#fff_48%,#fff_100%)] px-4 py-8 sm:px-6 md:px-8 lg:px-20 xl:px-32 2xl:px-48">
        <div className="mx-auto max-w-[1440px]">
          <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-6 shadow-card sm:p-8">
            <NotificationBlock type='error' message="You must be signed in to view this page." />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f7efe1_0%,#fff_48%,#fff_100%)] pb-12 sm:pb-16">
      <div className="px-4 pt-6 sm:px-6 sm:pt-8 md:px-8 lg:px-20 xl:px-32 2xl:px-48">
        <div className="mx-auto max-w-[1440px]">
          <div className="justify-center flex w-full mb-8 flex-col items-center">
            <p className="font-montserrat text-xs font-semibold uppercase text-brandColor">
              Your kitchen dashboard
            </p>
            <h1 className="mt-2 font-gentiumPlus text-3xl font-bold text-primary sm:text-4xl">
              Profile and saved recipes
            </h1>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.9fr)_minmax(320px,1fr)]">
            <SavedRecipes />
            <ProfileSection />
          </div>
        </div>
      </div>
    </main>
  );
}
