import React from 'react';
import { Search, HelpCircle, Plus, Minus, Home } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { neighborhoods } from '@/data/fhirResources';

interface SidebarProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onResourceSelect?: (resourceType: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  onZoomIn,
  onZoomOut,
  onResetView,
  onResourceSelect,
}) => {
  const getNeighborhoodColors = (color: string) => {
    const colorMap: Record<string, string> = {
      green: 'border-green-500 bg-green-50 text-green-800',
      blue: 'border-blue-500 bg-blue-50 text-blue-800', 
      purple: 'border-purple-500 bg-purple-50 text-purple-800',
    };
    return colorMap[color] || 'border-gray-500 bg-gray-50 text-gray-800';
  };

  const getIconColors = (color: string) => {
    const iconColorMap: Record<string, string> = {
      green: 'text-green-600',
      blue: 'text-blue-600',
      purple: 'text-purple-600',
    };
    return iconColorMap[color] || 'text-gray-600';
  };

  const getResourceIconColor = (neighborhood: string) => {
    const colorMap: Record<string, string> = {
      clinical: 'text-green-600',
      administrative: 'text-blue-600',
      financial: 'text-purple-600',
    };
    return colorMap[neighborhood] || 'text-gray-600';
  };

  const resourceIcons: Record<string, string> = {
    Patient: 'fa-user',
    Observation: 'fa-chart-line', 
    Condition: 'fa-diagnoses',
    Procedure: 'fa-procedures',
    Encounter: 'fa-handshake',
    Appointment: 'fa-calendar',
    Organization: 'fa-hospital',
    Coverage: 'fa-shield-alt',
    Claim: 'fa-file-invoice',
  };

  return (
    <aside className="w-80 bg-white shadow-lg border-r border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">FHIR Neighborhoods</h2>
        
        {/* Map Controls */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Map Controls</h3>
          <div className="flex space-x-2">
            <Button
              onClick={onZoomIn}
              size="sm"
              className="flex-1 text-xs"
            >
              <Plus className="h-3 w-3 mr-1" />
              Zoom In
            </Button>
            <Button
              onClick={onZoomOut}
              variant="secondary"
              size="sm"
              className="flex-1 text-xs"
            >
              <Minus className="h-3 w-3 mr-1" />
              Zoom Out
            </Button>
            <Button
              onClick={onResetView}
              variant="secondary"
              size="sm"
              className="flex-1 text-xs"
            >
              <Home className="h-3 w-3 mr-1" />
              Reset
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search resources..."
            className="pl-10"
          />
        </div>

        {/* Neighborhoods */}
        {neighborhoods.map((neighborhood) => (
          <div
            key={neighborhood.id}
            className={`mb-4 p-4 border-2 rounded-lg transition-colors hover:shadow-md ${getNeighborhoodColors(neighborhood.color)}`}
          >
            <div className="flex items-center mb-3">
              <i className={`fas ${neighborhood.icon} text-2xl ${getIconColors(neighborhood.color)} mr-3`}></i>
              <div>
                <h3 className="font-semibold text-gray-900">{neighborhood.name}</h3>
                <p className="text-sm text-gray-600">{neighborhood.description}</p>
              </div>
            </div>
            <div className="space-y-2">
              {neighborhood.resources.map((resourceType) => (
                <div
                  key={resourceType}
                  className="flex items-center text-sm text-gray-700 hover:text-gray-900 cursor-pointer transition-colors"
                  onClick={() => onResourceSelect?.(resourceType)}
                >
                  <i className={`fas ${resourceIcons[resourceType] || 'fa-cube'} w-4 mr-2 ${getResourceIconColor(neighborhood.id)}`}></i>
                  <span>{resourceType}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Help Section */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center mb-2">
            <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="font-medium text-blue-900">Need Help?</h3>
          </div>
          <p className="text-sm text-blue-800 mb-3">
            Click on buildings to explore FHIR resources in detail. Use the map controls to navigate.
          </p>
          <Button variant="outline" size="sm" className="w-full text-blue-700 border-blue-300 hover:bg-blue-100">
            View Documentation
          </Button>
        </div>
      </div>
    </aside>
  );
};
