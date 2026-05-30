export function HomeHero() {
  return (
    <div className="px-4 pb-2 pt-4 flex flex-col items-center">
      <svg
        width="100%"
        height="160"
        viewBox="0 0 340 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Background elements */}
        <circle cx="170" cy="80" r="68" fill="#F0FDF4" />

        {/* Jan Aushadhi Kendra storefront */}
        <rect x="40" y="68" width="72" height="52" rx="4" fill="#1B4332" />
        <rect x="44" y="72" width="64" height="44" rx="2" fill="#2D6A4F" />
        {/* Storefront door */}
        <rect x="64" y="90" width="24" height="26" rx="2" fill="#1B4332" />
        {/* Storefront window */}
        <rect x="48" y="76" width="24" height="18" rx="2" fill="#6EE7B7" opacity="0.4" />
        {/* Storefront sign */}
        <rect x="44" y="62" width="64" height="12" rx="2" fill="#1D6FE8" />
        <text x="76" y="71" textAnchor="middle" fill="white" fontSize="6" fontFamily="DM Sans, sans-serif" fontWeight="600">JAN AUSHADHI</text>
        {/* Roof */}
        <path d="M36 68 L76 48 L116 68" fill="#14532D" />

        {/* Prescription slip */}
        <g transform="translate(130, 30) rotate(-8)">
          <rect width="76" height="96" rx="4" fill="white" stroke="#D1D5DB" strokeWidth="1" />
          <rect x="6" y="8" width="64" height="6" rx="2" fill="#1B4332" opacity="0.15" />
          <rect x="6" y="20" width="48" height="4" rx="2" fill="#6B8099" opacity="0.2" />
          <rect x="6" y="30" width="56" height="4" rx="2" fill="#6B8099" opacity="0.2" />
          <rect x="6" y="40" width="44" height="4" rx="2" fill="#6B8099" opacity="0.2" />
          {/* Rx symbol */}
          <text x="56" y="58" fill="#1B4332" fontSize="22" fontFamily="serif" fontWeight="700" opacity="0.8">℞</text>
          <rect x="6" y="64" width="40" height="3" rx="1.5" fill="#1D6FE8" opacity="0.3" />
          <rect x="6" y="72" width="52" height="3" rx="1.5" fill="#1D6FE8" opacity="0.3" />
          <rect x="6" y="80" width="36" height="3" rx="1.5" fill="#1D6FE8" opacity="0.3" />
        </g>

        {/* Pill strip */}
        <g transform="translate(220, 85) rotate(12)">
          <rect width="88" height="32" rx="4" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
          {[0,1,2,3].map((i) => (
            <ellipse key={i} cx={12 + i * 22} cy="16" rx="8" ry="10" fill="#1D6FE8" opacity="0.75" />
          ))}
          {/* Perforation lines */}
          {[1,2,3].map((i) => (
            <line key={i} x1={i * 22} y1="2" x2={i * 22} y2="30" stroke="#BFDBFE" strokeWidth="0.5" strokeDasharray="2 2" />
          ))}
        </g>

        {/* Floating pill */}
        <ellipse cx="235" cy="52" rx="10" ry="6" fill="#1D6FE8" opacity="0.6" />
        <ellipse cx="241" cy="52" rx="4" ry="6" fill="#6EE7B7" opacity="0.8" />

        {/* Small cross / medical icon */}
        <circle cx="118" cy="50" r="12" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1" />
        <rect x="114" y="47" width="8" height="6" rx="1" fill="#1B4332" opacity="0.6" />
        <rect x="116" y="45" width="4" height="10" rx="1" fill="#1B4332" opacity="0.6" />
      </svg>

      <p className="text-[15px] text-[#6B8099] text-center mt-1 mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
        Look up any medicine. Find a cheaper generic.
      </p>
    </div>
  );
}
