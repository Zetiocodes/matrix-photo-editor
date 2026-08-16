import React from 'react';
import CustomSlider from '../UI/CustomSlider';
import { RotateCcw } from 'lucide-react';

export default function AdjustTool({ adjustments, onUpdateAdjustment, onResetAdjustments }) {
  const { brightness, contrast, saturation, temperature, blur } = adjustments;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200/60 pb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Adjustments</h3>
        <button
          onClick={onResetAdjustments}
          className="text-xs text-neutral-500 hover:text-neutral-900 transition-colors flex items-center space-x-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="space-y-3">
        <CustomSlider
          label="Brightness"
          value={brightness}
          min={-100}
          max={100}
          onChange={(v) => onUpdateAdjustment('brightness', v)}
        />

        <CustomSlider
          label="Contrast"
          value={contrast}
          min={-100}
          max={100}
          onChange={(v) => onUpdateAdjustment('contrast', v)}
        />

        <CustomSlider
          label="Saturation"
          value={saturation}
          min={-100}
          max={100}
          onChange={(v) => onUpdateAdjustment('saturation', v)}
        />

        <CustomSlider
          label="Temperature"
          value={temperature}
          min={-100}
          max={100}
          onChange={(v) => onUpdateAdjustment('temperature', v)}
        />

        <CustomSlider
          label="Blur"
          value={blur}
          min={0}
          max={20}
          step={0.5}
          unit="px"
          onChange={(v) => onUpdateAdjustment('blur', v)}
        />
      </div>
    </div>
  );
}
