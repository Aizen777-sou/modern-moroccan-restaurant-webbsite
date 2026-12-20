import { cn } from "../utils/cn";

export default function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#15803d" />
        <circle cx="24" cy="24" r="19.5" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1" />
        {/* Moroccan arch */}
        <path
          d="M14 35V23c0-6 4.5-10 10-13 5.500 3 10 7 10 13v12z"
          fill="#fff"
        />
        <path d="M19 35V24.500c0-3.500 2.300-6 5-7.500 2.700 1.500 5 4 5 7.500V35z" fill="#f97316" />
        <circle cx="24" cy="9" r="2" fill="#f97316" />
      </svg>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-xl font-bold tracking-tight",
            light ? "text-white" : "text-green-800"
          )}
        >
          Al Baraka
        </span>
        <span
          className={cn(
            "block text-[10px] font-semibold uppercase tracking-[0.25em] mt-1",
            light ? "text-orange-300" : "text-orange-500"
          )}
        >
          Restaurant · Tangier
        </span>
      </span>
    </span>
  );
}
