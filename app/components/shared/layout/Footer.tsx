import { RegularText } from "@/app/components/ui/Texts";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-brandColor-100 bg-gradient-to-b from-white to-primary-light/40 px-4 py-8 sm:px-6 md:px-8 lg:px-20 xl:px-32 2xl:px-48">
      <div className="mx-auto max-w-[1440px] text-center">
        <RegularText className="font-montserrat text-xs font-semibold uppercase tracking-[0.24em] text-brandColor">
          recipeDrip
        </RegularText>
        <RegularText className="mt-2 text-sm text-slate-600 sm:text-base">
          Curated recipes for everyday cooking inspiration.
        </RegularText>
        <a
          href="https://tanvirazad.com"
          target="_blank"
          rel="noreferrer"
          className="inline-block"
        >
          <RegularText className="mt-4 font-montserrat text-sm text-primary transition-colors hover:text-brandColor">
            Built by <span className="font-semibold text-brandColor">Tanvir Azad</span>
          </RegularText>
        </a>
        <RegularText className="mt-3 text-xs text-slate-500">
          {currentYear} recipeDrip. All rights reserved.
        </RegularText>
      </div>
    </footer>
  );
}
