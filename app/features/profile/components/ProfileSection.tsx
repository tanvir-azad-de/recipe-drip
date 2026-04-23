import React from 'react'
import { RegularText } from '@/app/components/ui/Texts'
import { ImageIcon } from '@/app/components/ui/ImageIcon'
import { signOut } from "@/app/libs/firebase/auth";
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/contexts/UserContext';

function ProfileSection() {

  const router = useRouter();
  const { user } = useAuth();


  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <aside className="order-1 w-full xl:order-2">
      <div className="rounded-[28px] border border-brandColor-100 bg-white/95 p-6 shadow-card sm:p-7 xl:sticky xl:top-24">
        <p className="font-montserrat text-xs font-semibold uppercase tracking-[0.24em] text-brandColor">
          Account
        </p>

        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl bg-primary-light/50 px-4 py-6 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-card">
            {user?.photoURL ? (
              <ImageIcon iconSrc={user.photoURL} />
            ) : (
              <span className="font-montserrat text-xl font-bold text-brandColor">
                {(user?.displayName || user?.email || "U").charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <RegularText className="text-sm uppercase tracking-[0.18em] text-slate-500">
            Welcome
          </RegularText>
          <RegularText className="mt-1 text-lg font-bold leading-7 text-primary">
            {user?.displayName || user?.email}
          </RegularText>
        </div>

        <button
          onClick={handleSignOut}
          className="mt-5 inline-flex w-full items-center justify-center rounded-full border border-brandColor bg-brandColor px-5 py-3 font-montserrat text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brandColor-900"
        >
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default ProfileSection