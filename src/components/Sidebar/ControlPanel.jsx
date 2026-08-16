import React from 'react';
import AdjustTool from '../Tools/AdjustTool';
import FilterTool from '../Tools/FilterTool';
import CropTool from '../Tools/CropTool';
import RotateTool from '../Tools/RotateTool';
import TextTool from '../Tools/TextTool';
import FrameTool from '../Tools/FrameTool';

export default function ControlPanel({
  activeTool,
  editingState,
  imageObj,
  imageMeta,
  onUpdateAdjustment,
  onResetAdjustments,
  onSelectFilter,
  onUpdateCrop,
  onResetCrop,
  onRotateLeft,
  onRotateRight,
  onFlipH,
  onFlipV,
  onUpdateText,
  onSelectFrame,
}) {
  return (
    <aside className="w-full md:w-80 bg-white border-t md:border-t-0 md:border-l border-neutral-200/80 p-4 overflow-y-auto max-h-[40vh] md:max-h-none shrink-0 z-10">
      {activeTool === 'adjust' && (
        <AdjustTool
          adjustments={editingState.adjustments}
          onUpdateAdjustment={onUpdateAdjustment}
          onResetAdjustments={onResetAdjustments}
        />
      )}

      {activeTool === 'filters' && (
        <FilterTool
          activeFilter={editingState.filter}
          onSelectFilter={onSelectFilter}
          imageObj={imageObj}
        />
      )}

      {activeTool === 'crop' && (
        <CropTool
          crop={editingState.crop}
          onUpdateCrop={onUpdateCrop}
          onResetCrop={onResetCrop}
          imageMeta={imageMeta}
        />
      )}

      {activeTool === 'rotate' && (
        <RotateTool
          rotation={editingState.rotation}
          flipH={editingState.flipH}
          flipV={editingState.flipV}
          onRotateLeft={onRotateLeft}
          onRotateRight={onRotateRight}
          onFlipH={onFlipH}
          onFlipV={onFlipV}
        />
      )}

      {activeTool === 'text' && (
        <TextTool
          textState={editingState.text}
          onUpdateText={onUpdateText}
        />
      )}

      {activeTool === 'frame' && (
        <FrameTool
          activeFrame={editingState.frame}
          onSelectFrame={onSelectFrame}
        />
      )}
    </aside>
  );
}
