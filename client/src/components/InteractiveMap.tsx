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
    <main className="flex-1 relative overflow-hidden bg-gradient-to-br from-sky-200 via-blue-100 to-green-100">
      {/* Animated clouds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="cloud cloud-1 absolute w-16 h-10 bg-white rounded-full opacity-80"></div>
        <div className="cloud cloud-2 absolute w-12 h-7 bg-white rounded-full opacity-70"></div>
        <div className="cloud cloud-3 absolute w-20 h-12 bg-white rounded-full opacity-60"></div>
        <div className="sun absolute top-8 right-8 w-16 h-16 bg-yellow-300 rounded-full animate-pulse shadow-lg shadow-yellow-200"></div>
      </div>

      <div 
        className={`w-full h-full relative ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} overflow-hidden perspective-1000`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          perspective: '1000px',
        }}
      >
        <div
          className="map-content transform-gpu"
          style={{
            transform: `scale(${mapState.scale}) translate(${mapState.translateX}px, ${mapState.translateY}px) rotateX(15deg)`,
            transformOrigin: 'center',
            transformStyle: 'preserve-3d',
            width: '1200px',
            height: '800px',
            position: 'relative',
            transition: isDragging ? 'none' : 'transform 0.3s ease',
          }}
        >
          {/* 3D Ground plane with texture */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-200 via-green-250 to-green-300 rounded-2xl shadow-2xl" 
               style={{ 
                 transform: 'rotateX(-15deg) translateZ(-50px)',
                 transformOrigin: 'center bottom',
                 backgroundImage: `
                   radial-gradient(circle at 25% 25%, rgba(255,255,255,0.3) 1px, transparent 1px),
                   radial-gradient(circle at 75% 75%, rgba(34,197,94,0.2) 1px, transparent 1px)
                 `,
                 backgroundSize: '40px 40px, 60px 60px'
               }}>
            {/* Ground grid pattern */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(34,197,94,0.3)" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </div>

          {/* Roads and Paths with 3D effect */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            <defs>
              <pattern id="road" patternUnits="userSpaceOnUse" width="20" height="4">
                <rect width="20" height="4" fill="#374151" />
                <rect x="0" y="1.5" width="8" height="1" fill="#FCD34D" />
                <rect x="12" y="1.5" width="8" height="1" fill="#FCD34D" />
              </pattern>
              <filter id="roadShadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="rgba(0,0,0,0.3)"/>
              </filter>
            </defs>
            {/* Main roads connecting neighborhoods with shadows */}
            <path d="M 200 300 L 600 300 L 600 500 L 1000 500" stroke="url(#road)" strokeWidth="40" fill="none" filter="url(#roadShadow)" />
            <path d="M 400 100 L 400 600" stroke="url(#road)" strokeWidth="30" fill="none" filter="url(#roadShadow)" />
            <path d="M 800 200 L 800 600" stroke="url(#road)" strokeWidth="30" fill="none" filter="url(#roadShadow)" />
          </svg>

          {/* Neighborhoods with 3D effect */}
          {neighborhoods.map((neighborhood) => (
            <div
              key={neighborhood.id}
              className={`absolute rounded-2xl border-4 p-6 transition-all duration-500 hover:shadow-2xl transform-gpu ${getNeighborhoodColors(neighborhood.color)} neighborhood-3d`}
              style={{
                left: `${neighborhood.position.x}px`,
                top: `${neighborhood.position.y}px`,
                width: `${neighborhood.size.width}px`,
                height: `${neighborhood.size.height}px`,
                transform: 'translateZ(10px)',
                transformStyle: 'preserve-3d',
                boxShadow: '0 15px 35px rgba(0,0,0,0.1), 0 5px 15px rgba(0,0,0,0.07)',
              }}
            >
              <h3 className={`text-lg font-bold mb-4 text-center ${getNeighborhoodTextColors(neighborhood.color)} drop-shadow-sm`}>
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
                    className={`building-3d absolute bg-gradient-to-b ${colors.from} ${colors.to} rounded-t-lg shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-4 hover:shadow-3xl cursor-pointer transform-gpu ${
                      resourceType === 'Patient' ? 'animate-float' : ''
                    } ${resourceType === 'Organization' ? 'animate-pulse' : ''}`}
                    style={{
                      left: `${resource.position.x}px`,
                      top: `${resource.position.y}px`,
                      width: `${resource.size.width}px`,
                      height: `${resource.size.height}px`,
                      transform: `translateZ(20px) ${resourceType === 'Patient' ? 'translateY(-5px)' : ''}`,
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.15), 0 4px 12px rgba(0,0,0,0.1)',
                      backgroundImage: `linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.1) 100%)`,
                      animationDelay: resourceType === 'Patient' ? '1s' : '0s',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onResourceClick(resourceType);
                    }}
                  >
                    {/* Building roof with 3D effect */}
                    <div 
                      className={`w-full h-4 ${colors.roof} rounded-t-lg relative overflow-hidden`}
                      style={{
                        boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
                    </div>
                    
                    {/* Building sides for depth */}
                    <div 
                      className="absolute top-4 left-full w-2 bg-black bg-opacity-20 rounded-r-sm"
                      style={{
                        height: `${resource.size.height - 16}px`,
                        transform: 'rotateY(90deg) translateZ(-1px)',
                        transformOrigin: 'left center',
                      }}
                    />
                    <div 
                      className="absolute top-4 left-0 h-2 bg-black bg-opacity-20 rounded-b-sm"
                      style={{
                        width: `${resource.size.width}px`,
                        transform: 'rotateX(90deg) translateZ(-1px)',
                        transformOrigin: 'center top',
                      }}
                    />
                    
                    {/* Building content */}
                    <div className="p-1 text-center flex flex-col items-center justify-center h-full relative">
                      {/* Windows */}
                      <div className="absolute inset-2 grid grid-cols-2 gap-1 opacity-60">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <div key={i} className="bg-blue-200 rounded-sm animate-pulse" style={{ animationDelay: `${i * 0.5}s` }}></div>
                        ))}
                      </div>
                      
                      <i className={`fas ${resource.icon} text-white text-sm mb-1 drop-shadow-lg z-10`} />
                      <div className="text-xs text-white font-medium leading-tight drop-shadow-md z-10">
                        {resourceType}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Enhanced Decorative Elements */}
          <div className="absolute top-40 left-1/2 transform-gpu" style={{ transform: 'translateZ(5px)' }}>
            <div className="park-3d w-12 h-12 bg-gradient-to-br from-green-300 to-green-500 rounded-full shadow-lg relative">
              <div className="absolute inset-1 bg-green-200 rounded-full animate-pulse"></div>
              <div className="absolute top-1 left-1 w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-2 left-3 w-1 h-1 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
          
          <div className="absolute bottom-40 right-40 transform-gpu" style={{ transform: 'translateZ(8px)' }}>
            <div className="landmark-3d w-8 h-12 bg-gradient-to-t from-yellow-400 to-yellow-300 rounded-t-full shadow-lg relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-yellow-500 animate-pulse"></div>
              <div className="absolute bottom-0 w-full h-6 bg-yellow-500 rounded-lg shadow-inner"></div>
            </div>
          </div>
          
          {/* 3D Trees with varying heights */}
          <div className="tree-3d absolute top-80 left-32 transform-gpu" style={{ transform: 'translateZ(3px)' }}>
            <div className="relative">
              <div className="w-2 h-8 bg-gradient-to-t from-amber-700 to-amber-600 rounded-sm shadow-md"></div>
              <div className="absolute -top-4 -left-2 w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-lg animate-sway"></div>
            </div>
          </div>
          
          <div className="tree-3d absolute bottom-80 left-80 transform-gpu" style={{ transform: 'translateZ(4px)' }}>
            <div className="relative">
              <div className="w-2 h-6 bg-gradient-to-t from-amber-700 to-amber-600 rounded-sm shadow-md"></div>
              <div className="absolute -top-3 -left-1.5 w-5 h-5 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-lg animate-sway" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
          
          <div className="tree-3d absolute top-60 right-80 transform-gpu" style={{ transform: 'translateZ(6px)' }}>
            <div className="relative">
              <div className="w-2 h-10 bg-gradient-to-t from-amber-700 to-amber-600 rounded-sm shadow-md"></div>
              <div className="absolute -top-5 -left-2.5 w-7 h-7 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-lg animate-sway" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>

          {/* Animated vehicles on roads */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
            {/* Car 1 - horizontal road */}
            <div 
              className="vehicle absolute w-6 h-3 bg-gradient-to-r from-red-400 to-red-500 rounded-lg shadow-md animate-drive-horizontal"
              style={{
                top: '292px',
                left: '200px',
                transform: 'translateZ(15px)',
              }}
            >
              <div className="absolute top-0.5 left-1 w-1 h-1 bg-yellow-300 rounded-full"></div>
              <div className="absolute top-0.5 right-1 w-1 h-1 bg-yellow-300 rounded-full"></div>
            </div>
            
            {/* Car 2 - vertical road */}
            <div 
              className="vehicle absolute w-3 h-6 bg-gradient-to-b from-blue-400 to-blue-500 rounded-lg shadow-md animate-drive-vertical"
              style={{
                top: '100px',
                left: '392px',
                transform: 'translateZ(15px) rotate(90deg)',
              }}
            >
              <div className="absolute top-1 left-0.5 w-1 h-1 bg-yellow-300 rounded-full"></div>
              <div className="absolute bottom-1 left-0.5 w-1 h-1 bg-yellow-300 rounded-full"></div>
            </div>
            
            {/* Ambulance - special vehicle */}
            <div 
              className="vehicle absolute w-8 h-4 bg-gradient-to-r from-white to-gray-100 rounded-lg shadow-lg animate-drive-horizontal-slow"
              style={{
                top: '492px',
                left: '600px',
                transform: 'translateZ(15px)',
              }}
            >
              <div className="absolute inset-0 border-2 border-red-500 rounded-lg"></div>
              <div className="absolute top-1 left-2 w-1 h-1 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute top-0.5 left-1 w-0.5 h-0.5 bg-yellow-300 rounded-full"></div>
              <div className="absolute top-0.5 right-1 w-0.5 h-0.5 bg-yellow-300 rounded-full"></div>
            </div>
          </div>

          {/* Floating particles for ambiance */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="particle absolute w-1 h-1 bg-white rounded-full opacity-60 animate-float"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${10 + i * 12}%`,
                  animationDelay: `${i * 0.8}s`,
                  animationDuration: `${3 + i * 0.5}s`,
                }}
              />
            ))}
          </div>

          {/* Street lights */}
          <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
            <div className="streetlight absolute" style={{ left: '380px', top: '280px', transform: 'translateZ(25px)' }}>
              <div className="w-1 h-8 bg-gray-600 rounded-sm shadow-md"></div>
              <div className="absolute -top-2 -left-1 w-3 h-2 bg-yellow-200 rounded-full animate-pulse shadow-lg"></div>
            </div>
            <div className="streetlight absolute" style={{ left: '780px', top: '180px', transform: 'translateZ(25px)' }}>
              <div className="w-1 h-8 bg-gray-600 rounded-sm shadow-md"></div>
              <div className="absolute -top-2 -left-1 w-3 h-2 bg-yellow-200 rounded-full animate-pulse shadow-lg"></div>
            </div>
          </div>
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
