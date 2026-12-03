import type { ReactNode } from 'react';

interface HomeBrandFooterProps {
  children?: ReactNode;
}

/**
 * Seamless white-dominant lower section wrapping Popular corridors and the
 * #goRouteBuddy watermark block down to the bottom edge behind the floating nav.
 */
export function HomeBrandFooter({ children }: HomeBrandFooterProps) {
  return (
    <div className="relative -mx-4 overflow-hidden bg-white px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-3 dark:bg-background">
      {/* Commute & Noida landmark line-art background image */}
      <img
        src="/images/footer-watermark.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] select-none object-cover object-top opacity-80 dark:opacity-15 dark:invert"
      />

      {/* Soft top fade into white sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-background via-background/60 to-transparent"
      />

      <div className="relative z-10 space-y-7">
        {children}

        <section aria-label="RouteBuddy India" className="space-y-2.5 px-1 pt-2">
          <p className="text-[30px] font-extrabold italic tracking-tight text-slate-500/80 dark:text-slate-400">
            #goRouteBuddy
          </p>
          <div className="space-y-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <p className="flex items-center gap-2">
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                aria-label="India flag"
                className="shrink-0 rounded-[2px] shadow-sm"
              >
                <rect width="18" height="4" fill="#FF9933" />
                <rect y="4" width="18" height="4" fill="#FFFFFF" />
                <rect y="8" width="18" height="4" fill="#138808" />
                <circle cx="9" cy="6" r="1.4" fill="none" stroke="#000080" strokeWidth="0.6" />
              </svg>
              <span>Made for India</span>
            </p>
            <p className="flex items-center gap-2">
              <span role="img" aria-label="Heart">
                ❤️
              </span>
              <span>Crafted in Noida</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
