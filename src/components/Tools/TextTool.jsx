import React from 'react';
import { FONT_OPTIONS } from '../../types/editorDefaults';
import CustomSlider from '../UI/CustomSlider';
import { AlignLeft, AlignCenter, AlignRight, Trash2 } from 'lucide-react';

const TEXT_COLORS = [
  { id: 'white', hex: '#ffffff', label: 'White' },
  { id: 'black', hex: '#1a1a19', label: 'Charcoal' },
  { id: 'cream', hex: '#f4f1ea', label: 'Warm Cream' },
  { id: 'olive', hex: '#4a5e4d', label: 'Olive' },
  { id: 'amber', hex: '#d4a373', label: 'Amber' },
  { id: 'navy', hex: '#1d2d44', label: 'Navy' },
];

export default function TextTool({ textState, onUpdateText }) {
  const { text = '', fontSize = 36, color = '#ffffff', align = 'center', fontFamily = 'sans', position = { x: 50, y: 50 } } = textState;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200/60 pb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Text Overlay</h3>
        {text && (
          <button
            onClick={() => onUpdateText({ text: '' })}
            className="text-xs text-red-600 hover:text-red-700 transition-colors flex items-center space-x-1"
          >
            <Trash2 className="w-3 h-3" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Input */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-neutral-700">Text Content</label>
        <input
          type="text"
          value={text}
          onChange={(e) => onUpdateText({ text: e.target.value })}
          placeholder="Type overlay text here..."
          className="w-full px-3 py-2 bg-white border border-neutral-200 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-[#4a5e4d] focus:ring-1 focus:ring-[#4a5e4d]"
        />
      </div>

      {/* Font Family */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-neutral-700">Font Style</label>
        <div className="grid grid-cols-3 gap-1.5">
          {FONT_OPTIONS.map((font) => (
            <button
              key={font.id}
              onClick={() => onUpdateText({ fontFamily: font.id })}
              className={`py-1.5 px-2 rounded-md border text-[11px] font-medium transition-all ${
                fontFamily === font.id
                  ? 'border-[#4a5e4d] bg-[#f0f3f0]/60 text-[#4a5e4d]'
                  : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
              }`}
            >
              {font.name}
            </button>
          ))}
        </div>
      </div>

      {/* Alignment */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-neutral-700">Alignment</label>
        <div className="flex space-x-1">
          {[
            { id: 'left', icon: AlignLeft },
            { id: 'center', icon: AlignCenter },
            { id: 'right', icon: AlignRight },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = align === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onUpdateText({ align: item.id })}
                className={`flex-1 py-1.5 flex items-center justify-center rounded-md border transition-all ${
                  isSelected
                    ? 'border-[#4a5e4d] bg-[#f0f3f0]/60 text-[#4a5e4d]'
                    : 'border-neutral-200 bg-white text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-neutral-700">Color</label>
        <div className="flex items-center space-x-2">
          {TEXT_COLORS.map((c) => (
            <button
              key={c.id}
              onClick={() => onUpdateText({ color: c.hex })}
              title={c.label}
              className={`w-6 h-6 rounded-full border transition-transform ${
                color === c.hex ? 'scale-110 ring-2 ring-[#4a5e4d] ring-offset-1 border-transparent' : 'border-neutral-300 hover:scale-105'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Font Size & Position Sliders */}
      <div className="space-y-2 pt-1 border-t border-neutral-100">
        <CustomSlider
          label="Font Size"
          value={fontSize}
          min={16}
          max={96}
          step={2}
          defaultValue={36}
          onChange={(v) => onUpdateText({ fontSize: v })}
        />

        <CustomSlider
          label="Vertical Position"
          value={position?.y ?? 50}
          min={10}
          max={90}
          step={1}
          defaultValue={50}
          unit="%"
          onChange={(v) => onUpdateText({ position: { ...position, y: v } })}
        />

        <CustomSlider
          label="Horizontal Position"
          value={position?.x ?? 50}
          min={10}
          max={90}
          step={1}
          defaultValue={50}
          unit="%"
          onChange={(v) => onUpdateText({ position: { ...position, x: v } })}
        />
      </div>
    </div>
  );
}
