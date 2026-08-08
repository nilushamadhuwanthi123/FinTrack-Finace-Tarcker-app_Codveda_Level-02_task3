export default function Logo({ size = 32, showLabel = true, className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#0F172A" />
        <path d="M10 42 L24 30 L34 38 L54 16" stroke="url(#logoGrad)" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="54" cy="16" r="4" fill="#10B981" />
      </svg>
      {showLabel && <span className="font-display font-bold text-lg tracking-tight">FinTrack</span>}
    </div>
  );
}
