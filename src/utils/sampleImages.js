// Generate self-contained SVG sample images so user can edit immediately without external network calls

function createSVGSample(title, subtitle, bg1, bg2, accentColor, iconType) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}" />
        <stop offset="100%" stop-color="${bg2}" />
      </linearGradient>
      <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.2"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#g)" />
    
    <!-- Architectural / Minimal Shapes -->
    ${iconType === 'architecture' ? `
      <rect x="250" y="150" width="700" height="500" rx="12" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="4"/>
      <circle cx="600" cy="350" r="140" fill="${accentColor}" fill-opacity="0.35"/>
      <path d="M 350 600 L 600 280 L 850 600 Z" fill="#ffffff" fill-opacity="0.15"/>
      <line x1="250" y1="520" x2="950" y2="520" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2"/>
    ` : ''}
    
    ${iconType === 'nature' ? `
      <circle cx="600" cy="400" r="220" fill="url(#accent)"/>
      <path d="M 200 700 Q 400 450 600 550 T 1000 400 L 1000 800 L 200 800 Z" fill="#2d372e" fill-opacity="0.5"/>
      <path d="M 100 800 Q 450 350 800 600 T 1200 500 L 1200 800 L 100 800 Z" fill="#1b241c" fill-opacity="0.7"/>
      <circle cx="850" cy="220" r="50" fill="#ffffff" fill-opacity="0.6"/>
    ` : ''}

    ${iconType === 'minimal' ? `
      <rect x="400" y="200" width="400" height="400" transform="rotate(45 600 400)" fill="none" stroke="${accentColor}" stroke-width="8" stroke-opacity="0.5"/>
      <circle cx="600" cy="400" r="80" fill="#ffffff" fill-opacity="0.8"/>
      <line x1="200" y1="400" x2="1000" y2="400" stroke="#ffffff" stroke-opacity="0.2" stroke-width="2"/>
      <line x1="600" y1="100" x2="600" y2="700" stroke="#ffffff" stroke-opacity="0.2" stroke-width="2"/>
    ` : ''}

    <text x="600" y="720" font-family="-apple-system, sans-serif" font-size="28" font-weight="500" fill="#ffffff" fill-opacity="0.9" text-anchor="middle" letter-spacing="4">${title.toUpperCase()}</text>
    <text x="600" y="750" font-family="-apple-system, sans-serif" font-size="16" fill="#ffffff" fill-opacity="0.6" text-anchor="middle">${subtitle}</text>
  </svg>`;
  
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_IMAGES = [
  {
    id: 'sample-1',
    name: 'Minimal Architecture',
    url: createSVGSample('Minimal Architecture', 'Frame Sample Photo 01', '#2c3531', '#111714', '#4a5e4d', 'architecture'),
  },
  {
    id: 'sample-2',
    name: 'Forest Mist',
    url: createSVGSample('Forest Mist', 'Frame Sample Photo 02', '#3d4a3e', '#1c241d', '#8ba88f', 'nature'),
  },
  {
    id: 'sample-3',
    name: 'Geometric Calm',
    url: createSVGSample('Geometric Calm', 'Frame Sample Photo 03', '#4a4441', '#1f1c1b', '#d4a373', 'minimal'),
  },
];
