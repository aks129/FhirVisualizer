import { useState, useCallback, useRef, useEffect } from 'react';

interface MapState {
  scale: number;
  translateX: number;
  translateY: number;
}

interface MapInteraction {
  mapState: MapState;
  isDragging: boolean;
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
  handleMouseDown: (e: React.MouseEvent) => void;
  handleMouseMove: (e: React.MouseEvent) => void;
  handleMouseUp: () => void;
  handleWheel: (e: React.WheelEvent) => void;
  handleTouchStart: (e: React.TouchEvent) => void;
  handleTouchMove: (e: React.TouchEvent) => void;
  handleTouchEnd: () => void;
}

export function useMapInteraction(): MapInteraction {
  const [mapState, setMapState] = useState<MapState>({
    scale: 1,
    translateX: 0,
    translateY: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const startTranslateRef = useRef({ x: 0, y: 0 });

  const zoomIn = useCallback(() => {
    setMapState(prev => ({
      ...prev,
      scale: Math.min(prev.scale * 1.2, 3)
    }));
  }, []);

  const zoomOut = useCallback(() => {
    setMapState(prev => ({
      ...prev,
      scale: Math.max(prev.scale / 1.2, 0.5)
    }));
  }, []);

  const resetView = useCallback(() => {
    setMapState({
      scale: 1,
      translateX: 0,
      translateY: 0,
    });
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    startTranslateRef.current = { x: mapState.translateX, y: mapState.translateY };
  }, [mapState.translateX, mapState.translateY]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = (e.clientX - dragStartRef.current.x) / mapState.scale;
    const deltaY = (e.clientY - dragStartRef.current.y) / mapState.scale;

    setMapState(prev => ({
      ...prev,
      translateX: startTranslateRef.current.x + deltaX,
      translateY: startTranslateRef.current.y + deltaY,
    }));
  }, [isDragging, mapState.scale]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      zoomIn();
    } else {
      zoomOut();
    }
  }, [zoomIn, zoomOut]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      startTranslateRef.current = { x: mapState.translateX, y: mapState.translateY };
    }
  }, [mapState.translateX, mapState.translateY]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    e.preventDefault();

    const deltaX = (e.touches[0].clientX - dragStartRef.current.x) / mapState.scale;
    const deltaY = (e.touches[0].clientY - dragStartRef.current.y) / mapState.scale;

    setMapState(prev => ({
      ...prev,
      translateX: startTranslateRef.current.x + deltaX,
      translateY: startTranslateRef.current.y + deltaY,
    }));
  }, [isDragging, mapState.scale]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Global mouse events for dragging
  useEffect(() => {
    if (!isDragging) return;

    const handleGlobalMouseMove = (e: MouseEvent) => {
      const deltaX = (e.clientX - dragStartRef.current.x) / mapState.scale;
      const deltaY = (e.clientY - dragStartRef.current.y) / mapState.scale;

      setMapState(prev => ({
        ...prev,
        translateX: startTranslateRef.current.x + deltaX,
        translateY: startTranslateRef.current.y + deltaY,
      }));
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleGlobalMouseMove);
    document.addEventListener('mouseup', handleGlobalMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, mapState.scale]);

  return {
    mapState,
    isDragging,
    zoomIn,
    zoomOut,
    resetView,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleWheel,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
}
