// Logo và vòng tiến độ
export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 28" aria-hidden="true">
      <rect width="40" height="28" rx="6" fill="var(--plate)" />
      <rect x="3" y="3" width="34" height="22" rx="3.5" fill="none" stroke="#fff" strokeWidth="1.6" />
      <path d="M7 14h26" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="13" cy="14" r="3.4" fill="#fff" />
      <circle cx="27" cy="14" r="4.4" fill="var(--signal)" stroke="var(--plate)" strokeWidth="1.6" />
    </svg>
  );
}

export function Meter({ pct, label, color }) {
  return (
    <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label}>
      <i style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}
