export interface FhirResourceElement {
  name: string;
  description: string;
  cardinality: string;
  type?: string;
}

export interface FhirResourceRelationship {
  description: string;
  resourceType?: string;
}

export interface FhirResourceData {
  name: string;
  type: string;
  description: string;
  elements: FhirResourceElement[];
  relationships: FhirResourceRelationship[];
  icon: string;
  color: string;
  neighborhood: 'clinical' | 'administrative' | 'financial';
  sampleJson: any;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface Neighborhood {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  resources: string[];
  position: { x: number; y: number };
  size: { width: number; height: number };
}
