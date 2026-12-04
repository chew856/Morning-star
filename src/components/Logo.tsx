/** Library mark: two stacked form sheets with a folded corner. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect x="4" y="6" width="18" height="22" rx="1.5" fill="#F1E4C0" stroke="#1D2A28" strokeWidth="1.5" />
      <path d="M9 3h13l6 6v18.5a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5v-23A1.5 1.5 0 0 1 9 3z" fill="#FDFCF8" stroke="#1D2A28" strokeWidth="1.5" />
      <path d="M22 3v6h6" fill="none" stroke="#1D2A28" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11.5 14h12M11.5 18h12M11.5 22h7" stroke="#1F5A4E" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
