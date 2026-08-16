import React, { useRef, useEffect, useState, useCallback } from 'react';
import { renderCanvas } from '../../utils/canvasRenderer';
import CropOverlay from './CropOverlay';
import EmptyState from './EmptyState';
import { Eye, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

export default function WorkspaceCanvas({
  imageObj,
  editingState,
  activeTool,
  isShowingOriginal,
  setIsShowingOriginal,
  onUploadFile,
  onSelectSample,
  onUpdateCrop,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [containerBounds, setContainerBounds] = useState(null);

  // Render Canvas when image or editing state changes
  useEffect(() => {
    if (!imageObj || !canvasRef.current) return;

    renderCanvas(canvasRef.current, imageObj, editingState, {
      isExport: false,
      renderOriginalOnly: isShowingOriginal,
    });
  }, [imageObj, editingState, isShowingOriginal]);

  // Track canvas bounding box for Crop handle relative calculations
  useEffect(() => {
    if (!canvasRef.current) return;
    const updateBounds = () => {
      const rect = canvasRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerBounds(rect);
      }
    };
    updateBounds();
    window.addEventListener('resize', updateBounds);
    return () => window.removeEventListener('resize', updateBounds);
  }, [imageObj, editingState, activeTool]);

  return (
    <main
      ref={containerRef}
      className="flex-1 bg-[#f6f6f4] relative flex items-center justify-center p-4 md:p-8 overflow-hidden select-none"
    >
      {!imageObj ? (
        <EmptyState onUploadFile={onUploadFile} onSelectSample={onSelectSample} />
      ) : (
        <div className="relative flex flex-col items-center justify-center max-w-full max-h-full">
          {/* Canvas Wrapper */}
          <div className="relative shadow-md rounded-md overflow-hidden bg-white border border-neutral-200/80">
            <canvas ref={canvasRef} className="block max-w-full max-h-[72vh] object-contain" />

            {/* Interactive Crop Overlay */}
            {activeTool === 'crop' && !isShowingOriginal && (
              <CropOverlay
                crop={editingState.crop}
                onUpdateCrop={onUpdateCrop}
                containerBounds={containerBounds}
              />
            )}
          </div>

          {/* Canvas Floating Quick Toolbar (Before/After & Status) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2 px-3 py-1.5 bg-white/90 backdrop-blur-md border border-neutral-200/80 rounded-full shadow-sm text-xs z-10">
            <button
              onMouseDown={() => setIsShowingOriginal(true)}
              onMouseUp={() => setIsShowingOriginal(false)}
              onMouseLeave={() => setIsShowingOriginal(false)}
              onTouchStart={() => setIsShowingOriginal(true)}
              onTouchEnd={() => setIsShowingOriginal(false)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all flex items-center space-x-1.5 cursor-pointer ${
                isShowingOriginal
                  ? 'bg-[#4a5e4d] text-white shadow-2xs'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isShowingOriginal ? 'Showing Original' : 'Hold to View Original'}</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
