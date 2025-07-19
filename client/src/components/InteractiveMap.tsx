import React from 'react';
import { useMapInteraction } from '@/hooks/useMapInteraction';
import { neighborhoods, fhirResources } from '@/data/fhirResources';
import { Plus, Minus, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InteractiveMapProps {
  onResourceClick: (resourceType: string) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ onResourceClick }) => {
  const {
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
  } = useMapInteraction();

  const getBuildingColors = (color: string) => {
    const colorMap: Record<string, { from: string; to: string; roof: string }> = {
      green: { from: 'from-green-300', to: 'to-green-500', roof: 'bg-green-600' },
      blue: { from: 'from-blue-300', to: 'to-blue-500', roof: 'bg-blue-600' },
      red: { from: 'from-red-300', to: 'to-red-500', roof: 'bg-red-600' },
      indigo: { from: 'from-indigo-300', to: 'to-indigo-500', roof: 'bg-indigo-600' },
      purple: { from: 'from-purple-300', to: 'to-purple-500', roof: 'bg-purple-600' },
      yellow: { from: 'from-yellow-300', to: 'to-yellow-500', roof: 'bg-yellow-600' },
      gray: { from: 'from-gray-300', to: 'to-gray-500', roof: 'bg-gray-600' },
    };
    return colorMap[color] || { from: 'from-gray-300', to: 'to-gray-500', roof: 'bg-gray-600' };
  };

  const getNeighborhoodColors = (color: string) => {
    const colorMap: Record<string, string> = {
      green: 'bg-green-100 border-green-500',
      blue: 'bg-blue-100 border-blue-500',
      purple: 'bg-purple-100 border-purple-500',
    };
    return colorMap[color] || 'bg-gray-100 border-gray-500';
  };

  const getNeighborhoodTextColors = (color: string) => {
    const colorMap: Record<string, string> = {
      green: 'text-green-700',
      blue: 'text-blue-700', 
      purple: 'text-purple-700',
    };
    return colorMap[color] || 'text-gray-700';
  };

  return (
    <main className="flex-1 relative overflow-hidden">
      <div 
        className={`w-full h-full relative ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} overflow-hidden`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="map-content"
          style={{
            transform: `scale(${mapState.scale}) translate(${mapState.translateX}px, ${mapState.translateY}px)`,
            transformOrigin: 'center',
            width: '1200px',
            height: '800px',
            position: 'relative',
            transition: isDragging ? 'none' : 'transform 0.3s ease',
          }}
        >
          {/* Roads and Paths */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            <defs>
              <pattern id="road" patternUnits="userSpaceOnUse" width="20" height="4">
                <rect width="20" height="4" fill="#E5E7EB" />
                <rect x="0" y="1.5" width="8" height="1" fill="white" />
                <rect x="12" y="1.5" width="8" height="1" fill="white" />
              </pattern>
            </defs>
            {/* Main roads connecting neighborhoods */}
            <path d="M 200 300 L 600 300 L 600 500 L 1000 500" stroke="url(#road)" strokeWidth="40" fill="none" />
            <path d="M 400 100 L 400 600" stroke="url(#road)" strokeWidth="30" fill="none" />
            <path d="M 800 200 L 800 600" stroke="url(#road)" strokeWidth="30" fill="none" />
          </svg>

          {/* Neighborhoods */}
          {neighborhoods.map((neighborhood) => (
            <div
              key={neighborhood.id}
              className={`absolute rounded-2xl border-4 p-6 transition-all duration-300 hover:shadow-lg ${getNeighborhoodColors(neighborhood.color)}`}
              style={{
                left: `${neighborhood.position.x}px`,
                top: `${neighborhood.position.y}px`,
                width: `${neighborhood.size.width}px`,
                height: `${neighborhood.size.height}px`,
              }}
            >
              <h3 className={`text-lg font-bold mb-4 text-center ${getNeighborhoodTextColors(neighborhood.color)}`}>
                {neighborhood.name}
              </h3>
              
              {/* Buildings in this neighborhood */}
              {neighborhood.resources.map((resourceType) => {
                const resource = fhirResources[resourceType];
                if (!resource) return null;

                const colors = getBuildingColors(resource.color);

                return (
                  <div
                    key={resourceType}
                    className={`building absolute bg-gradient-to-b ${colors.from} ${colors.to} rounded-t-lg shadow-lg transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-xl cursor-pointer`}
                    style={{
                      left: `${resource.position.x}px`,
                      top: `${resource.position.y}px`,
                      width: `${resource.size.width}px`,
                      height: `${resource.size.height}px`,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onResourceClick(resourceType);
                    }}
                  >
                    <div className={`w-full h-4 ${colors.roof} rounded-t-lg`} />
                    <div className="p-1 text-center flex flex-col items-center justify-center h-full">
                      <i className={`fas ${resource.icon} text-white text-sm mb-1`} />
                      <div className="text-xs text-white font-medium leading-tight">
                        {resourceType}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Decorative Elements */}
          <div className="absolute top-40 left-1/2 w-8 h-8 bg-green-400 rounded-full animate-pulse" title="Park" />
          <div className="absolute bottom-40 right-40 w-6 h-6 bg-yellow-400 rounded-full animate-pulse" title="Landmark" />
          
          {/* Additional decorative trees and elements */}
          <div className="absolute top-80 left-32 w-6 h-6 bg-green-500 rounded-full" title="Tree" />
          <div className="absolute bottom-80 left-80 w-4 h-4 bg-green-500 rounded-full" title="Tree" />
          <div className="absolute top-60 right-80 w-5 h-5 bg-green-500 rounded-full" title="Tree" />
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-6 right-6 flex flex-col space-y-2 z-10">
        <Button
          onClick={zoomIn}
          size="icon"
          className="w-12 h-12 bg-white text-gray-600 shadow-lg hover:bg-gray-50 border"
          variant="secondary"
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button
          onClick={zoomOut}
          size="icon"
          className="w-12 h-12 bg-white text-gray-600 shadow-lg hover:bg-gray-50 border"
          variant="secondary"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Button
          onClick={resetView}
          size="icon"
          className="w-12 h-12 bg-white text-gray-600 shadow-lg hover:bg-gray-50 border"
          variant="secondary"
        >
          <Home className="h-4 w-4" />
        </Button>
      </div>

      {/* Map Scale Indicator */}
      <div className="absolute bottom-6 left-6 bg-white rounded-lg shadow-lg px-3 py-2 text-sm text-gray-600 z-10">
        Scale: {Math.round(mapState.scale * 100)}%
      </div>
    </main>
  );
};
