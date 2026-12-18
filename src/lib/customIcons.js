/** Custom line icons (not available in lucide). Same props as lucide icons. */
function Svg({ size = 24, strokeWidth = 1.6, children, ...rest }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 48 48" fill="none"
      stroke="currentColor" strokeWidth={strokeWidth * 1.4} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {children}
    </svg>
  );
}
export const Motorbike = (p) => (
  <Svg {...p}><circle cx="11" cy="34" r="6"/><circle cx="37" cy="34" r="6"/><path d="M11 34l8-10h9l9 10M19 24l-3-5h-5M28 24l4-8h5M22 34h9"/><circle cx="25" cy="9" r="3"/><path d="M25 13l-3 8"/></Svg>
);
export const TaxiPhone = (p) => (
  <Svg {...p}><rect x="12" y="4" width="24" height="40" rx="4"/><path d="M20 8h8M22 40h4"/><path d="M24 14a6 6 0 016 6c0 4-6 10-6 10s-6-6-6-10a6 6 0 016-6z"/><circle cx="24" cy="20" r="2"/></Svg>
);
export const TukTuk = (p) => (
  <Svg {...p}><path d="M6 14h30l4 8v10H6z"/><path d="M10 14v-3h26v3M14 22h22M26 22v10"/><circle cx="14" cy="36" r="4" fill="var(--color-primary-900, #2a0a4c)"/><circle cx="34" cy="36" r="4" fill="var(--color-primary-900, #2a0a4c)"/></Svg>
);
