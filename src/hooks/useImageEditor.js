import { useState, useCallback, useEffect } from 'react';
import { useHistory } from './useHistory';
import { DEFAULT_EDITING_STATE, DEFAULT_ADJUSTMENTS } from '../types/editorDefaults';

export function useImageEditor() {
  const [imageObj, setImageObj] = useState(null);
  const [imageMeta, setImageMeta] = useState(null);
  const [activeTool, setActiveTool] = useState('adjust');
  const [isShowingOriginal, setIsShowingOriginal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const {
    state: editingState,
    pushState,
    undo,
    redo,
    canUndo,
    canRedo,
    resetHistory,
  } = useHistory(DEFAULT_EDITING_STATE);

  // Load Image File or URL
  const loadImage = useCallback((src, name = 'photo.jpg') => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setImageObj(img);
      setImageMeta({
        name,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        aspectRatio: (img.naturalWidth || img.width) / (img.naturalHeight || img.height),
      });
      resetHistory(DEFAULT_EDITING_STATE);
    };
    img.src = src;
  }, [resetHistory]);

  const loadFromFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    loadImage(url, file.name);
  }, [loadImage]);

  // Adjustments Update
  const updateAdjustment = useCallback((key, value) => {
    const nextState = {
      ...editingState,
      adjustments: {
        ...editingState.adjustments,
        [key]: value,
      },
    };
    pushState(nextState);
  }, [editingState, pushState]);

  const resetAdjustments = useCallback(() => {
    const nextState = {
      ...editingState,
      adjustments: { ...DEFAULT_ADJUSTMENTS },
    };
    pushState(nextState);
  }, [editingState, pushState]);

  // Filter Update
  const setFilter = useCallback((filterId) => {
    const nextState = {
      ...editingState,
      filter: filterId,
    };
    pushState(nextState);
  }, [editingState, pushState]);

  // Crop Update
  const updateCrop = useCallback((newCrop) => {
    const nextState = {
      ...editingState,
      crop: { ...editingState.crop, ...newCrop },
    };
    pushState(nextState);
  }, [editingState, pushState]);

  const resetCrop = useCallback(() => {
    const nextState = {
      ...editingState,
      crop: { x: 0, y: 0, width: 1, height: 1, aspect: 'free' },
    };
    pushState(nextState);
  }, [editingState, pushState]);

  // Rotation & Flip Updates
  const rotateLeft = useCallback(() => {
    const nextState = {
      ...editingState,
      rotation: (editingState.rotation - 90 + 360) % 360,
    };
    pushState(nextState);
  }, [editingState, pushState]);

  const rotateRight = useCallback(() => {
    const nextState = {
      ...editingState,
      rotation: (editingState.rotation + 90) % 360,
    };
    pushState(nextState);
  }, [editingState, pushState]);

  const flipHorizontal = useCallback(() => {
    const nextState = {
      ...editingState,
      flipH: !editingState.flipH,
    };
    pushState(nextState);
  }, [editingState, pushState]);

  const flipVertical = useCallback(() => {
    const nextState = {
      ...editingState,
      flipV: !editingState.flipV,
    };
    pushState(nextState);
  }, [editingState, pushState]);

  // Text Update
  const updateText = useCallback((textPatch) => {
    const nextState = {
      ...editingState,
      text: {
        ...editingState.text,
        ...textPatch,
      },
    };
    pushState(nextState);
  }, [editingState, pushState]);

  // Frame Update
  const setFrame = useCallback((frameId) => {
    const nextState = {
      ...editingState,
      frame: frameId,
    };
    pushState(nextState);
  }, [editingState, pushState]);

  // Global Reset Edits
  const resetAllEdits = useCallback(() => {
    pushState(DEFAULT_EDITING_STATE);
  }, [pushState]);

  // Keyboard Shortcuts (Cmd+Z / Cmd+Shift+Z)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't intercept if user typing in text input
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canUndo, canRedo, undo, redo]);

  return {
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
  };
}
