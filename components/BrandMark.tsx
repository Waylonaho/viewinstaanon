export default function BrandMark({ size = 24 }: { size?: number }) {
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
        fill="#09090b"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.25"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      <path d="M7 25L25 7" stroke="#E11D48" strokeWidth="1.75" />
      <rect x="13" y="13" width="6" height="6" fill="#FAFAFA" />
    </svg>
  );
}
