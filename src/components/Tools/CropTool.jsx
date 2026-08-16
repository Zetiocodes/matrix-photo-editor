import React from 'react';
import { CROP_RATIOS } from '../../types/editorDefaults';
import { RotateCcw, Check, Square } from 'lucide-react';

export default function CropTool({ crop, onUpdateCrop, onResetCrop, imageMeta }) {
  const currentAspect = crop.aspect || 'free';

  const handleSelectAspect = (ratioObj) => {
    if (!ratioObj.value) {
      // Free aspect ratio: reset aspect lock
      onUpdateCrop({ aspect: 'free' });
      return;
    }

    const targetRatio = ratioObj.value;
    const imgAspect = imageMeta ? imageMeta.aspectRatio : 1;

    let newW = 0.9;
    let newH = 0.9;

    // Calculate crop rectangle dimensions normalized (0 to 1) according to aspect ratio
    if (targetRatio > imgAspect) {
      // Widescreen relative to image
      newW = 0.9;
      newH = (0.9 * imgAspect) / targetRatio;
    } else {
      // Tall relative to image
      newH = 0.9;
      newW = (0.9 * targetRatio) / imgAspect;
    }

    const newX = (1 - newW) / 2;
    const newY = (1 - newH) / 2;

    onUpdateCrop({
      x: Math.max(0, newX),
      y: Math.max(0, newY),
      width: Math.min(1, newW),
      height: Math.min(1, newH),
      aspect: ratioObj.id,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200/60 pb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Aspect Ratio</h3>
        <button
          onClick={onResetCrop}
          className="text-xs text-neutral-500 hover:text-neutral-900 transition-colors flex items-center space-x-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {CROP_RATIOS.map((ratio) => {
          const isSelected = currentAspect === ratio.id;
          return (
            <button
              key={ratio.id}
              onClick={() => handleSelectAspect(ratio)}
              className={`flex items-center space-x-2.5 p-2.5 rounded-lg border text-xs font-medium transition-all ${
                isSelected
                  ? 'border-[#4a5e4d] bg-[#f0f3f0]/60 text-[#4a5e4d]'
                  : 'border-neutral-200/80 bg-white text-neutral-700 hover:border-neutral-300'
              }`}
            >
              <div className={`w-4 h-4 rounded border flex items-center justify-center ${isSelected ? 'border-[#4a5e4d] bg-[#4a5e4d] text-white' : 'border-neutral-300'}`}>
                {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </div>
              <span>{ratio.name}</span>
            </button>
          );
        })}
      </div>

      <div className="p-3 bg-neutral-50 border border-neutral-200/60 rounded-lg text-xs text-neutral-600 space-y-1">
        <p className="font-medium text-neutral-800">Crop Tip</p>
        <p className="text-neutral-500">
          Drag the handles directly on the canvas image to adjust the crop frame boundary.
        </p>
      </div>
    </div>
  );
}
