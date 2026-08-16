import { getFilterCSSString, applyTemperatureOverlay } from './filterEffects';
import { FRAME_STYLES, FONT_OPTIONS } from '../types/editorDefaults';

/**
 * Main Deterministic Canvas Renderer
 */
export function renderCanvas(canvas, image, editingState, options = {}) {
  if (!canvas || !image) return;

  const {
    isExport = false,
    renderOriginalOnly = false,
    maxDisplayWidth = 1600,
    maxDisplayHeight = 1200,
  } = options;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  const imgW = image.naturalWidth || image.width;
  const imgH = image.naturalHeight || image.height;

  if (!imgW || !imgH) return;

  // 1. Calculate Crop Rect in source pixels
  const state = renderOriginalOnly
    ? { adjustments: {}, filter: 'original', crop: { x: 0, y: 0, width: 1, height: 1 }, rotation: 0, flipH: false, flipV: false, text: { text: '' }, frame: 'none' }
    : editingState;

  const crop = state.crop || { x: 0, y: 0, width: 1, height: 1 };
  const cropX = Math.max(0, Math.min(imgW, crop.x * imgW));
  const cropY = Math.max(0, Math.min(imgH, crop.y * imgH));
  const cropW = Math.max(10, Math.min(imgW - cropX, crop.width * imgW));
  const cropH = Math.max(10, Math.min(imgH - cropY, crop.height * imgH));

  // 2. Account for Rotation swap (90° or 270°)
  const rotation = state.rotation || 0;
  const isRotated90 = rotation === 90 || rotation === 270;
  const rotatedW = isRotated90 ? cropH : cropW;
  const rotatedH = isRotated90 ? cropW : cropH;

  // 3. Account for Frame sizes
  const frameStyle = FRAME_STYLES.find((f) => f.id === state.frame) || FRAME_STYLES[0];
  let frameLeft = 0;
  let frameTop = 0;
  let frameRight = 0;
  let frameBottom = 0;

  if (frameStyle.id !== 'none') {
    const minDim = Math.min(rotatedW, rotatedH);
    const borderPx = Math.round(minDim * (frameStyle.borderSize || 0.05));
    frameLeft = borderPx;
    frameTop = borderPx;
    frameRight = borderPx;
    frameBottom = borderStyleBottom(frameStyle, borderPx, minDim);
  }

  function borderStyleBottom(style, basePx, minDim) {
    if (style.bottomMargin) {
      return Math.round(minDim * style.bottomMargin);
    }
    return basePx;
  }

  const totalContentW = rotatedW + frameLeft + frameRight;
  const totalContentH = rotatedH + frameTop + frameBottom;

  // 4. Calculate Final Canvas Canvas Output Dimensions (Scaling for preview vs full-res export)
  let scaleFactor = 1;
  if (!isExport) {
    const scaleX = maxDisplayWidth / totalContentW;
    const scaleY = maxDisplayHeight / totalContentH;
    scaleFactor = Math.min(1, scaleX, scaleY);
  }

  // Account for devicePixelRatio for sharp display on Retina displays
  const dpr = isExport ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(totalContentW * scaleFactor);
  const targetH = Math.round(totalContentH * scaleFactor);

  canvas.width = Math.round(targetW * dpr);
  canvas.height = Math.round(targetH * dpr);

  // Set CSS layout size
  canvas.style.width = `${targetW}px`;
  canvas.style.height = `${targetH}px`;

  ctx.save();
  ctx.scale(dpr * scaleFactor, dpr * scaleFactor);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 5. Draw Frame Background if frame enabled
  if (frameStyle.id !== 'none') {
    ctx.fillStyle = frameStyle.color || '#ffffff';
    ctx.fillRect(0, 0, totalContentW, totalContentH);
  } else {
    ctx.clearRect(0, 0, totalContentW, totalContentH);
  }

  // 6. Draw Main Image with Filters & Transformations
  ctx.save();
  ctx.translate(frameLeft + rotatedW / 2, frameTop + rotatedH / 2);

  if (rotation !== 0) {
    ctx.rotate((rotation * Math.PI) / 180);
  }

  const scaleX = state.flipH ? -1 : 1;
  const scaleY = state.flipV ? -1 : 1;
  if (scaleX !== 1 || scaleY !== 1) {
    ctx.scale(scaleX, scaleY);
  }

  // Set filter string
  const filterCSS = getFilterCSSString(state.adjustments, state.filter);
  ctx.filter = filterCSS;

  // Draw image cropped
  ctx.drawImage(
    image,
    cropX, cropY, cropW, cropH,
    -cropW / 2, -cropH / 2, cropW, cropH
  );

  ctx.restore(); // Restore filter & transformation matrix

  // 7. Apply Temperature overlay if temperature adjustment set
  if (state.adjustments?.temperature) {
    ctx.save();
    ctx.translate(frameLeft, frameTop);
    applyTemperatureOverlay(ctx, rotatedW, rotatedH, state.adjustments.temperature);
    ctx.restore();
  }

  // 8. Draw Frame details (e.g. inner fine border lines, polaroid photo line)
  if (frameStyle.innerBorder) {
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.lineWidth = Math.max(1, Math.round(Math.min(rotatedW, rotatedH) * 0.002));
    ctx.strokeRect(frameLeft, frameTop, rotatedW, rotatedH);
  }

  // 9. Render Text Overlay
  if (state.text?.text && state.text.text.trim().length > 0) {
    ctx.save();
    const fontObj = FONT_OPTIONS.find((f) => f.id === state.text.fontFamily) || FONT_OPTIONS[0];
    
    // Scale text size proportional to rotated image resolution
    const baseDim = Math.min(totalContentW, totalContentH);
    const scaledFontSize = Math.max(12, Math.round((state.text.fontSize / 500) * baseDim));
    
    ctx.font = `600 ${scaledFontSize}px ${fontObj.family}`;
    ctx.fillStyle = state.text.color || '#ffffff';
    ctx.textAlign = state.text.align || 'center';
    ctx.textBaseline = 'middle';

    // Position relative to total canvas percentage (0 - 100%)
    const posX = (state.text.position?.x ?? 50) * (totalContentW / 100);
    const posY = (state.text.position?.y ?? 50) * (totalContentH / 100);

    // Subtle drop shadow for legibility over image
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = Math.round(scaledFontSize * 0.2);
    ctx.shadowOffsetY = Math.round(scaledFontSize * 0.05);

    ctx.fillText(state.text.text, posX, posY);
    ctx.restore();
  }

  ctx.restore(); // Restore scale DPR
}
