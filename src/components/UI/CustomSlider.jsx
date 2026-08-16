import React from 'react';
import { RotateCcw } from 'lucide-react';

export default function CustomSlider({
  label,
  value,
  min = -100,
  max = 100,
  step = 1,
  defaultValue = 0,
  onChange,
  unit = '',
}) {
  const isChanged = value !== defaultValue;

  return (
    <div className="space-y-1.5 py-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-neutral-700">{label}</span>
        <div className="flex items-center space-x-2">
          <span className="font-mono text-[11px] text-neutral-500 w-9 text-right">
            {value > 0 && unit !== '%' ? `+${value}` : value}{unit}
          </span>
          {isChanged && (
            <button
              onClick={() => onChange(defaultValue)}
              title="Reset slider"
              className="text-neutral-400 hover:text-neutral-700 transition-colors p-0.5"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
      <div className="relative flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer focus:outline-none"
        />
      </div>
    </div>
  );
}
