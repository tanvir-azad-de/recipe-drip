"use client"
import Link from 'next/link';
import Logo from '../../../svg/Logo';
import { useAuth } from '@/app/contexts/UserContext';

export default function Header() {
  const { user, loading } = useAuth();

  if (loading) {
    return <></>;
  }
  return (
    <header className="px-4 sm:px-6 md:px-8 lg:px-20 xl:px-32 2xl:px-48 bg-white py-4 sticky top-0 z-50 border-b-2 border-neutral shadow-card">
      <div className="flex justify-between items-center">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-6">
          <Link href={user ? "/profile" : "/auth"}>
            <button className="px-3 py-2 text-sm md:text-base text-primary font-bold hover:text-brandColor transition-colors">
              {user ? "PROFILE" : "SIGN IN"}
            </button>
          </Link>
          <Link href={"/search"}>
            <button className="px-3 py-2 text-sm md:text-base text-primary font-bold hover:text-brandColor transition-colors">
              SEARCH
            </button>
          </Link>
        </div>
      </div>
    </header >
  );
}
