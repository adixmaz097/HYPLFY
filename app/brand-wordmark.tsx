export default function BrandWordmark() {
  return (
    <svg className="brand-wordmark" viewBox="70 -640 5007 840" width="143" height="24" role="img" aria-label="HyprVector" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hw-grad" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#51c5f5" />
          <stop offset="0.53" stopColor="#6959f4" />
          <stop offset="1" stopColor="#901df1" />
        </linearGradient>
      </defs>
      <text x="0" y="0" fontFamily="Firjar, sans-serif" fontSize="1000" fontWeight="650" fontStretch="100%" fill="url(#hw-grad)"><tspan fill="var(--ink)">Hypr</tspan><tspan fill="url(#hw-grad)">Vector</tspan></text>
    </svg>
  );
}
