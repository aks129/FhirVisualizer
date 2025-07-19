import React, { useState } from 'react';
import { MapPin, Search, HelpCircle } from 'lucide-react';
import { InteractiveMap } from '@/components/InteractiveMap';
import { Sidebar } from '@/components/Sidebar';
import { ResourceModal } from '@/components/ResourceModal';
import { fhirResources } from '@/data/fhirResources';
import { FhirResourceData } from '@/types/fhir';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export default function Home() {
  const [selectedResource, setSelectedResource] = useState<FhirResourceData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isMobile = useIsMobile();

  const handleResourceClick = (resourceType: string) => {
    const resource = fhirResources[resourceType];
    if (resource) {
      setSelectedResource(resource);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedResource(null);
  };

  const mapControls = {
    onZoomIn: () => {
      // This will be handled by the InteractiveMap component internally
    },
    onZoomOut: () => {
      // This will be handled by the InteractiveMap component internally
    },
    onResetView: () => {
      // This will be handled by the InteractiveMap component internally
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-primary relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FHIR Town</h1>
                <p className="text-sm text-gray-600">Interactive Healthcare Resource Explorer</p>
              </div>
            </div>
            
            {!isMobile && (
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search resources..."
                    className="w-64 pl-10"
                  />
                </div>
                <Button variant="default">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  Help
                </Button>
              </div>
            )}

            {isMobile && (
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <Sidebar
                    onZoomIn={mapControls.onZoomIn}
                    onZoomOut={mapControls.onZoomOut}
                    onResetView={mapControls.onResetView}
                    onResourceSelect={handleResourceClick}
                  />
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-screen pt-16">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <Sidebar
            onZoomIn={mapControls.onZoomIn}
            onZoomOut={mapControls.onZoomOut}
            onResetView={mapControls.onResetView}
            onResourceSelect={handleResourceClick}
          />
        )}

        {/* Interactive Map */}
        <InteractiveMap onResourceClick={handleResourceClick} />
      </div>

      {/* Resource Detail Modal */}
      <ResourceModal
        resource={selectedResource}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
