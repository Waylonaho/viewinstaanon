export function SponsorshipDiagram() {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-20 mb-5 bg-[#09090b] border border-white/[0.09]"
      aria-hidden="true"
    >
      <line x1="12" y1="22" x2="228" y2="22" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <line x1="12" y1="44" x2="228" y2="44" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <line x1="12" y1="68" x2="228" y2="68" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

      <rect x="18" y="38" width="12" height="30" fill="#27272a" />
      <rect x="36" y="32" width="12" height="36" fill="#27272a" />
      <rect x="54" y="22" width="12" height="46" fill="#E11D48" />
      <rect x="72" y="42" width="12" height="26" fill="#27272a" />
      <rect x="90" y="34" width="12" height="34" fill="#27272a" />
      <rect x="108" y="16" width="12" height="52" fill="#E11D48" />
      <rect x="126" y="40" width="12" height="28" fill="#27272a" />
      <rect x="144" y="30" width="12" height="38" fill="#27272a" />
      <rect x="162" y="24" width="12" height="44" fill="#E11D48" />
      <rect x="180" y="36" width="12" height="32" fill="#27272a" />
      <rect x="198" y="33" width="12" height="35" fill="#27272a" />
      <rect x="216" y="41" width="10" height="27" fill="#27272a" />
    </svg>
  );
}

export function OutlierCurveDiagram() {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-20 mb-5 bg-[#09090b] border border-white/[0.09]"
      aria-hidden="true"
    >
      <line
        x1="12"
        y1="56"
        x2="228"
        y2="56"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polyline
        points="16,60 40,56 64,54 88,57 110,55 128,18 144,54 168,53 192,55 222,51"
        stroke="#10B981"
        strokeWidth="1.75"
        fill="none"
      />
      <line x1="128" y1="18" x2="128" y2="56" stroke="rgba(16,185,129,0.4)" strokeWidth="1" />
      <rect x="125" y="15" width="6" height="6" fill="#10B981" />
    </svg>
  );
}

export function FunnelTopologyDiagram() {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-20 mb-5 bg-[#09090b] border border-white/[0.09]"
      aria-hidden="true"
    >
      <line x1="56" y1="42" x2="100" y2="42" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <polyline points="136,42 158,42 158,24 180,24" stroke="#38BDF8" strokeWidth="1.25" fill="none" />
      <polyline points="136,42 158,42 158,60 180,60" stroke="rgba(255,255,255,0.22)" strokeWidth="1" fill="none" />

      <rect x="20" y="31" width="36" height="22" fill="#111114" stroke="rgba(255,255,255,0.22)" />
      <rect x="35" y="39" width="6" height="6" fill="#FAFAFA" />

      <rect x="100" y="29" width="36" height="26" fill="#111114" stroke="#38BDF8" />
      <rect x="115" y="39" width="6" height="6" fill="#38BDF8" />

      <rect x="180" y="15" width="40" height="18" fill="#111114" stroke="rgba(56,189,248,0.6)" />
      <line x1="188" y1="24" x2="212" y2="24" stroke="#38BDF8" strokeWidth="1.5" />

      <rect x="180" y="51" width="40" height="18" fill="#111114" stroke="rgba(255,255,255,0.18)" />
      <line x1="188" y1="60" x2="208" y2="60" stroke="#71717a" strokeWidth="1.5" />
    </svg>
  );
}
