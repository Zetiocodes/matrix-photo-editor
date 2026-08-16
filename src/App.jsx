import React from 'react';
import { useImageEditor } from './hooks/useImageEditor';
import TopBar from './components/Header/TopBar';
import ToolNav from './components/Sidebar/ToolNav';
import ControlPanel from './components/Sidebar/ControlPanel';
import WorkspaceCanvas from './components/Canvas/WorkspaceCanvas';
import { exportImage } from './utils/exportUtils';

export default function App() {
  const {
    imageObj,
    imageMeta,
    activeTool,
    setActiveTool,
    editingState,
    isShowingOriginal,
    setIsShowingOriginal,
    isExporting,
    setIsExporting,
    loadFromFile,
    loadImage,
    updateAdjustment,
    resetAdjustments,
    setFilter,
    updateCrop,
    resetCrop,
    rotateLeft,
    rotateRight,
    flipHorizontal,
    flipVertical,
    updateText,
    setFrame,
    resetAllEdits,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useImageEditor();

  // Export handler
  const handleExport = async () => {
    if (!imageObj) return;
    setIsExporting(true);
    try {
      await exportImage(imageObj, editingState, imageMeta?.name || 'photo.png');
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#f6f6f4] text-neutral-900 overflow-hidden font-sans antialiased">
      {/* Top Header Bar */}
      <TopBar
        imageMeta={imageMeta}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        onReset={resetAllEdits}
        onExport={handleExport}
        onUploadFile={loadFromFile}
        isExporting={isExporting}
        hasImage={!!imageObj}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {/* Tool Navigation Sidebar */}
        {imageObj && (
          <ToolNav activeTool={activeTool} onSelectTool={setActiveTool} />
        )}

        {/* Central Canvas Preview or Empty State Upload Area */}
        <WorkspaceCanvas
          imageObj={imageObj}
          editingState={editingState}
          activeTool={activeTool}
          isShowingOriginal={isShowingOriginal}
          setIsShowingOriginal={setIsShowingOriginal}
          onUploadFile={loadFromFile}
          onSelectSample={loadImage}
          onUpdateCrop={updateCrop}
        />

        {/* Contextual Controls Panel */}
        {imageObj && (
          <ControlPanel
            activeTool={activeTool}
            editingState={editingState}
            imageObj={imageObj}
            imageMeta={imageMeta}
            onUpdateAdjustment={updateAdjustment}
            onResetAdjustments={resetAdjustments}
            onSelectFilter={setFilter}
            onUpdateCrop={updateCrop}
            onResetCrop={resetCrop}
            onRotateLeft={rotateLeft}
            onRotateRight={rotateRight}
            onFlipH={flipHorizontal}
            onFlipV={flipVertical}
            onUpdateText={updateText}
            onSelectFrame={setFrame}
          />
        )}
      </div>
    </div>
  );
}
