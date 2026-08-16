/**
 * Builds CSS filter string for Canvas rendering context
 */
export function getFilterCSSString(adjustments = {}, filterId = 'original') {
  const {
    brightness = 0,
    contrast = 0,
    saturation = 0,
    blur = 0,
  } = adjustments;

  // Base adjustments mapping
  const bVal = Math.max(0, 100 + brightness);
  const cVal = Math.max(0, 100 + contrast);
  const sVal = Math.max(0, 100 + saturation);

  let filterParts = [
    `brightness(${bVal}%)`,
    `contrast(${cVal}%)`,
    `saturate(${sVal}%)`,
  ];

  if (blur > 0) {
    filterParts.push(`blur(${blur}px)`);
  }

  // Preset Filters superposition
  switch (filterId) {
    case 'natural':
      filterParts.push('contrast(106%) saturate(110%)');
      break;
    case 'warm':
      filterParts.push('sepia(25%) saturate(115%) hue-rotate(-10deg) brightness(102%)');
      break;
    case 'cool':
      filterParts.push('hue-rotate(12deg) saturate(95%) contrast(105%) brightness(102%)');
      break;
    case 'film':
      filterParts.push('contrast(115%) saturate(85%) sepia(18%) brightness(98%)');
      break;
    case 'mono':
      filterParts.push('grayscale(100%) contrast(120%) brightness(96%)');
      break;
    case 'fade':
      filterParts.push('contrast(88%) brightness(106%) saturate(80%)');
      break;
    case 'original':
    default:
      break;
  }

  return filterParts.join(' ');
}

/**
 * Apply temperature tint overlay onto canvas context if temperature != 0
 */
export function applyTemperatureOverlay(ctx, width, height, temperature = 0) {
  if (!temperature) return;

  ctx.save();
  ctx.globalCompositeOperation = 'color';

  if (temperature > 0) {
    // Warm: Orange/Amber tint
    const alpha = (temperature / 100) * 0.25;
    ctx.fillStyle = `rgba(235, 140, 45, ${alpha})`;
  } else {
    // Cool: Cyan/Blue tint
    const alpha = (Math.abs(temperature) / 100) * 0.25;
    ctx.fillStyle = `rgba(45, 140, 235, ${alpha})`;
  }

  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}
