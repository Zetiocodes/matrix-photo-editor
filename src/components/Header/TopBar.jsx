import React, { useRef } from 'react';
import { Undo2, Redo2, RotateCcw, Download, Upload, Image as ImageIcon, Frame as FrameIcon } from 'lucide-react';

export default function TopBar({
  imageMeta,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReset,
  onExport,
  onUploadFile,
  isExporting,
  hasImage,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUploadFile(e.target.files[0]);
    }
  };

  return (
    <header className="h-14 bg-white border-b border-neutral-200/80 px-4 flex items-center justify-between z-20 shrink-0 select-none">
      {/* Hidden File Input for local image import */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
      />

      {/* Left: Brand Logo & Open Photo Button */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-md bg-[#4a5e4d] text-white flex items-center justify-center shadow-xs">
          <FrameIcon className="w-4 h-4 stroke-[2.5]" />
        </div>
        <div className="flex items-baseline space-x-2 mr-2">
          <span className="font-semibold text-base tracking-tight text-neutral-900">Frame</span>
          <span className="text-[11px] font-medium tracking-wide uppercase text-neutral-400">Editor</span>
        </div>

        {/* Prominent Open/Import Photo Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          title="Import photo from your computer (JPG, PNG, WEBP)"
          className="px-3 py-1.5 rounded-md text-xs font-medium bg-neutral-100 hover:bg-neutral-200/80 active:bg-neutral-200 text-neutral-800 transition-colors flex items-center space-x-1.5 cursor-pointer border border-neutral-200/80"
        >
          <Upload className="w-3.5 h-3.5 text-[#4a5e4d]" />
          <span>Open Photo</span>
        </button>
      </div>

      {/* Center: Image Metadata */}
      {hasImage && imageMeta && (
        <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-neutral-50 border border-neutral-200/60 rounded-md text-xs text-neutral-600">
          <ImageIcon className="w-3.5 h-3.5 text-neutral-400" />
          <span className="font-medium text-neutral-700 max-w-[180px] truncate">{imageMeta.name}</span>
          <span className="text-neutral-300">•</span>
          <span className="font-mono text-[11px] text-neutral-500">
            {imageMeta.width} × {imageMeta.height}
          </span>
        </div>
      )}

      {/* Right: Actions */}
      <div className="flex items-center space-x-1.5 md:space-x-2">
        {hasImage && (
          <>
            <button
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo (⌘Z)"
              className={`p-2 rounded-md transition-colors flex items-center justify-center ${
                canUndo
                  ? 'text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200 cursor-pointer'
                  : 'text-neutral-300 cursor-not-allowed'
              }`}
            >
              <Undo2 className="w-4 h-4" />
            </button>

            <button
              onClick={onRedo}
              disabled={!canRedo}
              title="Redo (⌘⇧Z)"
              className={`p-2 rounded-md transition-colors flex items-center justify-center ${
                canRedo
                  ? 'text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200 cursor-pointer'
                  : 'text-neutral-300 cursor-not-allowed'
              }`}
            >
              <Redo2 className="w-4 h-4" />
            </button>

            <div className="h-4 w-px bg-neutral-200 my-auto mx-1" />

            <button
              onClick={onReset}
              title="Reset all edits"
              className="px-2.5 py-1.5 rounded-md text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              onClick={onExport}
              disabled={isExporting}
              className="ml-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium bg-[#4a5e4d] hover:bg-[#3d4f40] active:bg-[#324235] text-white shadow-xs transition-all flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              {isExporting ? (
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>Export PNG</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
}
