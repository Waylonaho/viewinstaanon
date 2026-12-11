export function SponsorshipDiagram() {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-20 mb-5 rounded-xl bg-[#09090b] border border-white/[0.06]"
      aria-hidden="true"
    >
      {/* Subtle baseline grid */}
      <line x1="16" y1="24" x2="224" y2="24" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <line x1="16" y1="44" x2="224" y2="44" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <line x1="16" y1="64" x2="224" y2="64" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

      {/* Segmented feed cadence bars (Organic vs Sponsored) */}
      <rect x="20" y="34" width="12" height="30" rx="2" fill="#27272a" />
      <rect x="38" y="28" width="12" height="36" rx="2" fill="#27272a" />
      <rect x="56" y="20" width="12" height="44" rx="2" fill="#F43F5E" />
      <rect x="74" y="38" width="12" height="26" rx="2" fill="#27272a" />
      <rect x="92" y="30" width="12" height="34" rx="2" fill="#27272a" />
      <rect x="110" y="16" width="12" height="48" rx="2" fill="#F43F5E" />
      <rect x="128" y="36" width="12" height="28" rx="2" fill="#27272a" />
      <rect x="146" y="26" width="12" height="38" rx="2" fill="#27272a" />
      <rect x="164" y="22" width="12" height="42" rx="2" fill="#F43F5E" />
      <rect x="182" y="32" width="12" height="32" rx="2" fill="#27272a" />
      <rect x="200" y="29" width="12" height="35" rx="2" fill="#27272a" />

      {/* Callout marker on sponsored post */}
      <circle cx="116" cy="11" r="2.5" fill="#F43F5E" />
    </svg>
  );
}

export function OutlierCurveDiagram() {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-20 mb-5 rounded-xl bg-[#09090b] border border-white/[0.06]"
      aria-hidden="true"
    >
      {/* Median baseline */}
      <line
        x1="16"
        y1="54"
        x2="224"
        y2="54"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      {/* Velocity curve */}
      <path
        d="M18 58 C 45 56, 62 52, 85 53 C 105 54, 118 18, 134 18 C 148 18, 160 51, 182 52 C 200 53, 212 49, 222 48"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Peak outlier node */}
      <circle cx="134" cy="18" r="5" fill="rgba(16,185,129,0.2)" />
      <circle cx="134" cy="18" r="2.5" fill="#10B981" />
      <line x1="134" y1="23" x2="134" y2="54" stroke="rgba(16,185,129,0.35)" strokeWidth="1" />
    </svg>
  );
}

export function FunnelTopologyDiagram() {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-20 mb-5 rounded-xl bg-[#09090b] border border-white/[0.06]"
      aria-hidden="true"
    >
      {/* Connecting routing lines */}
      <path d="M56 42 H102" stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" />
      <path d="M138 42 C 156 42, 160 25, 178 25" stroke="rgba(56,189,248,0.45)" strokeWidth="1.25" />
      <path d="M138 42 C 156 42, 160 59, 178 59" stroke="rgba(255,255,255,0.16)" strokeWidth="1.25" />

      {/* Node 1: Profile */}
      <rect x="20" y="30" width="36" height="24" rx="6" fill="#18181b" stroke="rgba(255,255,255,0.16)" />
      <circle cx="38" cy="42" r="3" fill="#FAFAFA" />

      {/* Node 2: Router / Trigger */}
      <rect x="102" y="28" width="36" height="28" rx="6" fill="#18181b" stroke="#38BDF8" strokeOpacity="0.6" />
      <circle cx="120" cy="42" r="3.5" fill="#38BDF8" />

      {/* Node 3A: DM Flow */}
      <rect x="178" y="15" width="42" height="20" rx="5" fill="#18181b" stroke="rgba(56,189,248,0.4)" />
      <line x1="186" y1="25" x2="212" y2="25" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />

      {/* Node 3B: Checkout */}
      <rect x="178" y="49" width="42" height="20" rx="5" fill="#18181b" stroke="rgba(255,255,255,0.14)" />
      <line x1="186" y1="59" x2="208" y2="59" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
