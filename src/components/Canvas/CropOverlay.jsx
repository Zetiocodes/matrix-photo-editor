import React, { useRef, useCallback } from 'react';

export default function CropOverlay({ crop, onUpdateCrop, containerBounds }) {
  const isDraggingRef = useRef(false);
  const dragTypeRef = useRef(null); // 'move' | handle name
  const startPosRef = useRef({ x: 0, y: 0 });
  const startCropRef = useRef({ ...crop });

  const { x = 0, y = 0, width = 1, height = 1 } = crop;

  const leftPct = x * 100;
  const topPct = y * 100;
  const widthPct = width * 100;
  const heightPct = height * 100;

  const handleMouseDown = useCallback((e, handleType) => {
    e.preventDefault();
    e.stopPropagation();
    isDraggingRef.current = true;
    dragTypeRef.current = handleType;
    startPosRef.current = { x: e.clientX, y: e.clientY };
    startCropRef.current = { ...crop };

    const handleMouseMove = (moveEvent) => {
      if (!isDraggingRef.current || !containerBounds) return;

      const deltaX = (moveEvent.clientX - startPosRef.current.x) / containerBounds.width;
      const deltaY = (moveEvent.clientY - startPosRef.current.y) / containerBounds.height;

      let { x: origX, y: origY, width: origW, height: origH } = startCropRef.current;
      let newX = origX;
      let newY = origY;
      let newW = origW;
      let newH = origH;

      const type = dragTypeRef.current;

      if (type === 'move') {
        newX = Math.max(0, Math.min(1 - origW, origX + deltaX));
        newY = Math.max(0, Math.min(1 - origH, origY + deltaY));
      } else {
        // Resize handles
        if (type.includes('left')) {
          const possibleX = Math.max(0, Math.min(origX + origW - 0.1, origX + deltaX));
          newW = origX + origW - possibleX;
          newX = possibleX;
        }
        if (type.includes('right')) {
          newW = Math.max(0.1, Math.min(1 - origX, origW + deltaX));
        }
        if (type.includes('top')) {
          const possibleY = Math.max(0, Math.min(origY + origH - 0.1, origY + deltaY));
          newH = origY + origH - possibleY;
          newY = possibleY;
        }
        if (type.includes('bottom')) {
          newH = Math.max(0.1, Math.min(1 - origY, origH + deltaY));
        }
      }

      onUpdateCrop({ x: newX, y: newY, width: newW, height: newH });
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [crop, containerBounds, onUpdateCrop]);

  return (
    <div className="absolute inset-0 pointer-events-auto select-none">
      {/* Outside Dim Overlay */}
      <div
        className="absolute bg-black/40"
        style={{ top: 0, left: 0, right: 0, height: `${topPct}%` }}
      />
      <div
        className="absolute bg-black/40"
        style={{ top: `${topPct}%`, left: 0, width: `${leftPct}%`, height: `${heightPct}%` }}
      />
      <div
        className="absolute bg-black/40"
        style={{ top: `${topPct}%`, right: 0, width: `${100 - (leftPct + widthPct)}%`, height: `${heightPct}%` }}
      />
      <div
        className="absolute bg-black/40"
        style={{ bottom: 0, left: 0, right: 0, height: `${100 - (topPct + heightPct)}%` }}
      />

      {/* Active Crop Box */}
      <div
        onMouseDown={(e) => handleMouseDown(e, 'move')}
        className="absolute border border-white/90 shadow-2xl cursor-move"
        style={{
          left: `${leftPct}%`,
          top: `${topPct}%`,
          width: `${widthPct}%`,
          height: `${heightPct}%`,
        }}
      >
        {/* Rule of Thirds Grid Lines */}
        <div className="w-full h-full grid grid-cols-3 grid-rows-3 pointer-events-none opacity-40">
          <div className="border-r border-b border-white/60" />
          <div className="border-r border-b border-white/60" />
          <div className="border-b border-white/60" />
          <div className="border-r border-b border-white/60" />
          <div className="border-r border-b border-white/60" />
          <div className="border-b border-white/60" />
          <div className="border-r border-white/60" />
          <div className="border-r border-white/60" />
          <div />
        </div>

        {/* 4 Corner Handles */}
        <div
          onMouseDown={(e) => handleMouseDown(e, 'top-left')}
          className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4a5e4d] rounded-xs cursor-nwse-resize shadow-sm"
        />
        <div
          onMouseDown={(e) => handleMouseDown(e, 'top-right')}
          className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4a5e4d] rounded-xs cursor-nesw-resize shadow-sm"
        />
        <div
          onMouseDown={(e) => handleMouseDown(e, 'bottom-left')}
          className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4a5e4d] rounded-xs cursor-nesw-resize shadow-sm"
        />
        <div
          onMouseDown={(e) => handleMouseDown(e, 'bottom-right')}
          className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4a5e4d] rounded-xs cursor-nwse-resize shadow-sm"
        />

        {/* 4 Edge Handles */}
        <div
          onMouseDown={(e) => handleMouseDown(e, 'top')}
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-white/90 border border-neutral-400 rounded-xs cursor-ns-resize"
        />
        <div
          onMouseDown={(e) => handleMouseDown(e, 'bottom')}
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-white/90 border border-neutral-400 rounded-xs cursor-ns-resize"
        />
        <div
          onMouseDown={(e) => handleMouseDown(e, 'left')}
          className="absolute top-1/2 -top-3 -left-1 w-2 h-6 bg-white/90 border border-neutral-400 rounded-xs cursor-ew-resize"
        />
        <div
          onMouseDown={(e) => handleMouseDown(e, 'right')}
          className="absolute top-1/2 -top-3 -right-1 w-2 h-6 bg-white/90 border border-neutral-400 rounded-xs cursor-ew-resize"
        />
      </div>
    </div>
  );
}
