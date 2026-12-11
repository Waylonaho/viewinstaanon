export default function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="#121215"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1.25"
      />
      {/* Outer precision lens ring */}
      <circle
        cx="16"
        cy="16"
        r="9.25"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.25"
      />
      {/* Aperture diagonal blades */}
      <path
        d="M11.2 11.2L20.8 20.8M20.8 11.2L16.8 15.2"
        stroke="#F43F5E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Core optical focal point */}
      <circle cx="16" cy="16" r="2.6" fill="#FAFAFA" />
      <circle cx="22.5" cy="9.5" r="1.5" fill="#F43F5E" />
    </svg>
  );
}
