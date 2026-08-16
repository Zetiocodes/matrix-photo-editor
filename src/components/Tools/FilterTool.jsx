import React, { useEffect, useRef } from 'react';
import { FILTER_PRESETS } from '../../types/editorDefaults';
import { getFilterCSSString, applyTemperatureOverlay } from '../../utils/filterEffects';
import { Check } from 'lucide-react';

function FilterThumbnail({ filter, activeFilter, onSelect, imageObj }) {
  const canvasRef = useRef(null);
  const isActive = activeFilter === filter.id;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageObj) return;

    const ctx = canvas.getContext('2d');
    const w = 120;
    const h = 80;
    canvas.width = w * 2;
    canvas.height = h * 2;
    ctx.scale(2, 2);

    ctx.clearRect(0, 0, w, h);
    ctx.filter = getFilterCSSString({}, filter.id);
    
    // Draw cropped center of original image
    const imgW = imageObj.naturalWidth || imageObj.width;
    const imgH = imageObj.naturalHeight || imageObj.height;
    const minDim = Math.min(imgW, imgH);
    const srcX = (imgW - minDim) / 2;
    const srcY = (imgH - minDim) / 2;

    ctx.drawImage(imageObj, srcX, srcY, minDim, minDim, 0, 0, w, h);
  }, [filter.id, imageObj]);

  return (
    <button
      onClick={() => onSelect(filter.id)}
      className={`group relative flex flex-col items-center p-2 rounded-lg border transition-all cursor-pointer text-left ${
        isActive
          ? 'border-[#4a5e4d] bg-[#f0f3f0]/50 ring-1 ring-[#4a5e4d]'
          : 'border-neutral-200/80 hover:border-neutral-300 bg-white'
      }`}
    >
      <div className="relative w-full aspect-3/2 rounded-md overflow-hidden bg-neutral-100">
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
        {isActive && (
          <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#4a5e4d] text-white flex items-center justify-center shadow-xs">
            <Check className="w-2.5 h-2.5" />
          </div>
        )}
      </div>
      <div className="w-full mt-2 flex items-center justify-between">
        <span className={`text-xs font-medium ${isActive ? 'text-[#4a5e4d]' : 'text-neutral-700'}`}>
          {filter.name}
        </span>
      </div>
    </button>
  );
}

export default function FilterTool({ activeFilter, onSelectFilter, imageObj }) {
  return (
    <div className="space-y-3">
      <div className="border-b border-neutral-200/60 pb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Preset Filters</h3>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {FILTER_PRESETS.map((filter) => (
          <FilterThumbnail
            key={filter.id}
            filter={filter}
            activeFilter={activeFilter}
            onSelect={onSelectFilter}
            imageObj={imageObj}
          />
        ))}
      </div>
    </div>
  );
}
