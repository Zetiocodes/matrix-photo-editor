export const DEFAULT_ADJUSTMENTS = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  temperature: 0,
  blur: 0,
};

export const FILTER_PRESETS = [
  { id: 'original', name: 'Original', description: 'Unprocessed natural image' },
  { id: 'natural', name: 'Natural', description: 'Subtle enhancement and natural vibrancy' },
  { id: 'warm', name: 'Warm', description: 'Soft golden amber glow' },
  { id: 'cool', name: 'Cool', description: 'Serene crisp blue undertones' },
  { id: 'film', name: 'Film', description: 'Analog cinematic character with deep shadows' },
  { id: 'mono', name: 'Mono', description: 'Timeless black & white monochrome' },
  { id: 'fade', name: 'Fade', description: 'Vintage matte lift with muted highlights' },
];

export const CROP_RATIOS = [
  { id: 'free', name: 'Free', value: null },
  { id: '1:1', name: '1:1 Square', value: 1 / 1 },
  { id: '4:5', name: '4:5 Portrait', value: 4 / 5 },
  { id: '16:9', name: '16:9 Widescreen', value: 16 / 9 },
  { id: '3:2', name: '3:2 Photo', value: 3 / 2 },
];

export const FRAME_STYLES = [
  { id: 'none', name: 'None' },
  { id: 'thin', name: 'Thin White', borderSize: 0.03, color: '#ffffff', innerBorder: true },
  { id: 'classic', name: 'Gallery Mat', borderSize: 0.08, color: '#fcfcf9', innerBorder: true },
  { id: 'polaroid', name: 'Polaroid Card', borderSize: 0.05, bottomMargin: 0.22, color: '#f8f8f5' },
  { id: 'matte', name: 'Charcoal Matte', borderSize: 0.06, color: '#1a1a19' },
];

export const FONT_OPTIONS = [
  { id: 'sans', name: 'Sans-Serif', family: 'Inter, system-ui, sans-serif' },
  { id: 'serif', name: 'Classic Serif', family: 'Georgia, serif' },
  { id: 'mono', name: 'Monospace', family: 'Courier New, monospace' },
];

export const DEFAULT_TEXT_STATE = {
  text: '',
  fontSize: 36,
  color: '#ffffff',
  align: 'center',
  fontFamily: 'sans',
  position: { x: 50, y: 50 }, // percentage 0-100
};

export const DEFAULT_EDITING_STATE = {
  adjustments: { ...DEFAULT_ADJUSTMENTS },
  filter: 'original',
  crop: { x: 0, y: 0, width: 1, height: 1, aspect: 'free' },
  rotation: 0, // 0, 90, 180, 270
  flipH: false,
  flipV: false,
  text: { ...DEFAULT_TEXT_STATE },
  frame: 'none',
};
