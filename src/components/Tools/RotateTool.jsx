import React from 'react';
import { RotateCcw, RotateCw, FlipHorizontal, FlipVertical } from 'lucide-react';

export default function RotateTool({
  rotation,
  flipH,
  flipV,
  onRotateLeft,
  onRotateRight,
  onFlipH,
  onFlipV,
}) {
  return (
    <div className="space-y-4">
      <div className="border-b border-neutral-200/60 pb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Rotate & Flip</h3>
      </div>

      <div className="space-y-3">
        <div className="text-xs font-medium text-neutral-700">Rotation (Current: {rotation}°)</div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onRotateLeft}
            className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg border border-neutral-200/80 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-neutral-500" />
            <span>90° Left</span>
          </button>

          <button
            onClick={onRotateRight}
            className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg border border-neutral-200/80 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-medium transition-colors"
          >
            <RotateCw className="w-4 h-4 text-neutral-500" />
            <span>90° Right</span>
          </button>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <div className="text-xs font-medium text-neutral-700">Flip Canvas</div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onFlipH}
            className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg border text-xs font-medium transition-all ${
              flipH
                ? 'border-[#4a5e4d] bg-[#f0f3f0]/60 text-[#4a5e4d]'
                : 'border-neutral-200/80 bg-white text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            <FlipHorizontal className="w-4 h-4" />
            <span>Horizontal</span>
          </button>

          <button
            onClick={onFlipV}
            className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg border text-xs font-medium transition-all ${
              flipV
                ? 'border-[#4a5e4d] bg-[#f0f3f0]/60 text-[#4a5e4d]'
                : 'border-neutral-200/80 bg-white text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            <FlipVertical className="w-4 h-4" />
            <span>Vertical</span>
          </button>
        </div>
      </div>
    </div>
  );
}
