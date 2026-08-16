import { useState, useCallback } from 'react';

const MAX_HISTORY = 30;

export function useHistory(initialState) {
  const [history, setHistory] = useState([initialState]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentState = history[currentIndex] || initialState;

  const pushState = useCallback((newState) => {
    setHistory((prevHistory) => {
      const updatedHistory = prevHistory.slice(0, currentIndex + 1);
      // Avoid duplicate consecutive states
      if (JSON.stringify(updatedHistory[updatedHistory.length - 1]) === JSON.stringify(newState)) {
        return prevHistory;
      }
      const newHistory = [...updatedHistory, newState];
      if (newHistory.length > MAX_HISTORY) {
        newHistory.shift();
      }
      return newHistory;
    });

    setHistory((prevHistory) => {
      setCurrentIndex(Math.min(prevHistory.length, MAX_HISTORY) - 1);
      return prevHistory;
    });
  }, [currentIndex]);

  const undo = useCallback(() => {
    setCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1));
  }, []);

  const redo = useCallback(() => {
    setCurrentIndex((prevIndex) => {
      setHistory((h) => {
        const maxIdx = h.length - 1;
        return h;
      });
      return prevIndex;
    });
    setHistory((prevHistory) => {
      setCurrentIndex((idx) => Math.min(prevHistory.length - 1, idx + 1));
      return prevHistory;
    });
  }, []);

  const resetHistory = useCallback((newInitialState) => {
    setHistory([newInitialState]);
    setCurrentIndex(0);
  }, []);

  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  return {
    state: currentState,
    pushState,
    undo,
    redo,
    canUndo,
    canRedo,
    resetHistory,
    historyLength: history.length,
  };
}
