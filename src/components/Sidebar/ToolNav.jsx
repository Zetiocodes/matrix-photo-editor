import React from 'react';
import { Sliders, Palette, Crop, RotateCw, Type, Square } from 'lucide-react';

const TOOLS = [
  { id: 'adjust', label: 'Adjust', icon: Sliders },
  { id: 'filters', label: 'Filters', icon: Palette },
  { id: 'crop', label: 'Crop', icon: Crop },
  { id: 'rotate', label: 'Rotate', icon: RotateCw },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'frame', label: 'Frame', icon: Square },
];

export default function ToolNav({ activeTool, onSelectTool }) {
  return (
    <aside className="w-full md:w-20 bg-white border-b md:border-b-0 md:border-r border-neutral-200/80 flex md:flex-col items-center justify-around md:justify-start py-1 md:py-3 px-2 md:space-y-1 z-10 shrink-0">
      {TOOLS.map((tool) => {
        const Icon = tool.icon;
        const isActive = activeTool === tool.id;

        return (
          <button
            key={tool.id}
            onClick={() => onSelectTool(tool.id)}
            className={`flex flex-col items-center justify-center w-14 h-12 md:w-16 md:h-14 rounded-lg transition-all text-xs font-medium ${
              isActive
                ? 'bg-[#f0f3f0] text-[#4a5e4d]'
                : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100/70'
            }`}
          >
            <Icon className={`w-4 h-4 md:w-5 md:h-5 mb-1 ${isActive ? 'text-[#4a5e4d]' : 'text-neutral-500'}`} />
            <span className="text-[11px] tracking-tight">{tool.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
