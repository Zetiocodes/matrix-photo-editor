import React from 'react';
import { FRAME_STYLES } from '../../types/editorDefaults';
import { Check } from 'lucide-react';

export default function FrameTool({ activeFrame, onSelectFrame }) {
  return (
    <div className="space-y-4">
      <div className="border-b border-neutral-200/60 pb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Border & Frame</h3>
      </div>

      <div className="space-y-2">
        {FRAME_STYLES.map((frame) => {
          const isActive = activeFrame === frame.id;
          return (
            <button
              key={frame.id}
              onClick={() => onSelectFrame(frame.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg border text-xs font-medium transition-all text-left ${
                isActive
                  ? 'border-[#4a5e4d] bg-[#f0f3f0]/60 text-[#4a5e4d]'
                  : 'border-neutral-200/80 bg-white text-neutral-700 hover:border-neutral-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                {/* Visual miniature representation */}
                <div className="w-8 h-8 rounded border border-neutral-200 bg-neutral-100 p-1 flex items-center justify-center">
                  {frame.id === 'none' && <div className="w-full h-full bg-neutral-300 rounded-xs" />}
                  {frame.id === 'thin' && <div className="w-full h-full bg-white border border-neutral-400" />}
                  {frame.id === 'classic' && <div className="w-full h-full bg-[#fcfcf9] p-0.5 border border-neutral-300"><div className="w-full h-full bg-neutral-400" /></div>}
                  {frame.id === 'polaroid' && <div className="w-full h-full bg-[#f8f8f5] p-0.5 pb-2 border border-neutral-300"><div className="w-full h-full bg-neutral-400" /></div>}
                  {frame.id === 'matte' && <div className="w-full h-full bg-[#1a1a19] p-0.5"><div className="w-full h-full bg-neutral-400" /></div>}
                </div>
                <div>
                  <span className="block font-medium">{frame.name}</span>
                </div>
              </div>
              {isActive && (
                <div className="w-5 h-5 rounded-full bg-[#4a5e4d] text-white flex items-center justify-center">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
