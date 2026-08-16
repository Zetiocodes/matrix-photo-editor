import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles } from 'lucide-react';
import { SAMPLE_IMAGES } from '../../utils/sampleImages';

export default function EmptyState({ onUploadFile, onSelectSample }) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUploadFile(e.target.files[0]);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-full max-w-xl p-8 md:p-12 rounded-2xl border-2 border-dashed transition-all flex flex-col items-center text-center ${
        isDragOver
          ? 'border-[#4a5e4d] bg-[#f0f3f0]/50 scale-[1.01]'
          : 'border-neutral-200 bg-white/70 hover:border-neutral-300 hover:bg-white/90 shadow-xs'
      }`}
    >
      {/* Subtle Icon */}
      <div className="w-14 h-14 rounded-full bg-[#f0f3f0] text-[#4a5e4d] flex items-center justify-center mb-5 shadow-2xs">
        <Upload className="w-6 h-6" />
      </div>

      {/* Typography */}
      <h2 className="text-xl font-semibold text-neutral-900 tracking-tight mb-1.5">
        Start with a photo
      </h2>
      <p className="text-xs text-neutral-500 max-w-sm mb-6 leading-relaxed">
        Drag and drop your JPG, PNG, or WEBP image here, or select a file to begin editing.
      </p>

      {/* Upload Button */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="px-5 py-2.5 rounded-lg text-xs font-medium bg-[#4a5e4d] hover:bg-[#3d4f40] active:bg-[#324235] text-white shadow-xs transition-all flex items-center space-x-2 cursor-pointer mb-8"
      >
        <Upload className="w-4 h-4" />
        <span>Upload Photo</span>
      </button>

      {/* Sample Photos Section */}
      <div className="w-full pt-6 border-t border-neutral-100">
        <div className="flex items-center justify-center space-x-1.5 text-[11px] font-medium uppercase tracking-wider text-neutral-400 mb-3">
          <Sparkles className="w-3 h-3 text-[#4a5e4d]" />
          <span>Or try a sample photo</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {SAMPLE_IMAGES.map((sample) => (
            <button
              key={sample.id}
              onClick={() => onSelectSample(sample.url, `${sample.name}.png`)}
              className="group relative flex flex-col items-center p-1.5 rounded-lg border border-neutral-200/80 bg-white hover:border-[#4a5e4d] hover:shadow-xs transition-all cursor-pointer text-left overflow-hidden"
            >
              <div className="w-full aspect-4/3 rounded-md overflow-hidden bg-neutral-100 mb-1.5">
                <img
                  src={sample.url}
                  alt={sample.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-[11px] font-medium text-neutral-700 truncate w-full text-center px-1">
                {sample.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
