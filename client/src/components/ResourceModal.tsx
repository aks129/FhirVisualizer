import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { JsonExplorer } from './JsonExplorer';
import { FhirResourceData } from '@/types/fhir';

interface ResourceModalProps {
  resource: FhirResourceData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({
  resource,
  isOpen,
  onClose,
}) => {
  if (!resource) return null;

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      green: 'bg-green-100 text-green-800 border-green-200',
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      red: 'bg-red-100 text-red-800 border-red-200',
      indigo: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      yellow: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      gray: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return colorMap[color] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getIconClasses = (color: string) => {
    const iconColorMap: Record<string, string> = {
      green: 'text-green-600 bg-green-100',
      blue: 'text-blue-600 bg-blue-100',
      red: 'text-red-600 bg-red-100',
      indigo: 'text-indigo-600 bg-indigo-100',
      purple: 'text-purple-600 bg-purple-100',
      yellow: 'text-yellow-600 bg-yellow-100',
      gray: 'text-gray-600 bg-gray-100',
    };
    return iconColorMap[color] || 'text-gray-600 bg-gray-100';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] flex flex-col p-0">
        <div className="flex h-full">
          {/* Resource Information Panel */}
          <div className="w-1/2 p-8 border-r border-gray-200 overflow-y-auto">
            <DialogHeader className="mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getIconClasses(resource.color)}`}>
                    <i className={`fas ${resource.icon} text-xl`}></i>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{resource.name}</h2>
                    <Badge variant="secondary" className={getColorClasses(resource.color)}>
                      {resource.type}
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </DialogHeader>

            {/* Resource Description */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">{resource.description}</p>
            </div>

            {/* Key Elements */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Elements</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {resource.elements.map((element, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-gray-900 truncate">{element.name}</div>
                        <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                          {element.type && (
                            <Badge variant="outline" className="text-xs">
                              {element.type}
                            </Badge>
                          )}
                          <Badge variant="secondary" className="text-xs">
                            {element.cardinality}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">{element.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Relationships */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Relationships</h3>
              <div className="space-y-2">
                {resource.relationships.map((relationship, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <ExternalLink className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-gray-700">{relationship.description}</span>
                    {relationship.resourceType && (
                      <Badge variant="outline" className="text-xs">
                        {relationship.resourceType}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* JSON Explorer Panel */}
          <div className="w-1/2 p-8 bg-gray-50 overflow-y-auto">
            <JsonExplorer data={resource.sampleJson} name={resource.name.split(' ')[0]} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
