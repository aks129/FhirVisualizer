import { FhirResourceData, Neighborhood } from '@/types/fhir';

export const neighborhoods: Neighborhood[] = [
  {
    id: 'clinical',
    name: 'Clinical District',
    description: 'Patient care and clinical data',
    color: 'green',
    icon: 'fa-user-md',
    resources: ['Patient', 'Observation', 'Condition', 'Procedure'],
    position: { x: 20, y: 20 },
    size: { width: 384, height: 264 }
  },
  {
    id: 'administrative',
    name: 'Administrative District', 
    description: 'Healthcare administration',
    color: 'blue',
    icon: 'fa-building',
    resources: ['Encounter', 'Appointment', 'Organization'],
    position: { x: 500, y: 20 },
    size: { width: 384, height: 264 }
  },
  {
    id: 'financial',
    name: 'Financial District',
    description: 'Billing and coverage',
    color: 'purple', 
    icon: 'fa-dollar-sign',
    resources: ['Coverage', 'Claim'],
    position: { x: 260, y: 350 },
    size: { width: 384, height: 192 }
  }
];

export const fhirResources: Record<string, FhirResourceData> = {
  Patient: {
    name: 'Patient Resource',
    type: 'Clinical Resource',
    description: 'Demographics and other administrative information about an individual receiving care or other health-related services.',
    elements: [
      { name: 'identifier', description: 'An identifier for this patient', cardinality: '0..*', type: 'Identifier' },
      { name: 'active', description: 'Whether this patient record is in active use', cardinality: '0..1', type: 'boolean' },
      { name: 'name', description: 'A name associated with the patient', cardinality: '0..*', type: 'HumanName' },
      { name: 'telecom', description: 'A contact detail for the individual', cardinality: '0..*', type: 'ContactPoint' },
      { name: 'gender', description: 'Administrative gender', cardinality: '0..1', type: 'code' },
      { name: 'birthDate', description: 'The date of birth for the individual', cardinality: '0..1', type: 'date' },
      { name: 'address', description: 'An address for the individual', cardinality: '0..*', type: 'Address' }
    ],
    relationships: [
      { description: 'Referenced by Observations for vital signs', resourceType: 'Observation' },
      { description: 'Referenced by Conditions for diagnoses', resourceType: 'Condition' },
      { description: 'Referenced by Encounters for visits', resourceType: 'Encounter' }
    ],
    icon: 'fa-user',
    color: 'green',
    neighborhood: 'clinical',
    position: { x: 32, y: 48 },
    size: { width: 64, height: 80 },
    sampleJson: {
      resourceType: "Patient",
      id: "patient-123",
      identifier: [
        {
          system: "http://hospital.org/identifiers",
          value: "12345"
        }
      ],
      active: true,
      name: [
        {
          family: "Smith",
          given: ["John", "William"],
          use: "official"
        }
      ],
      telecom: [
        {
          system: "phone",
          value: "555-0123",
          use: "home"
        },
        {
          system: "email", 
          value: "john.smith@example.com"
        }
      ],
      gender: "male",
      birthDate: "1985-03-15",
      address: [
        {
          line: ["123 Main Street"],
          city: "Anytown",
          state: "NY",
          postalCode: "12345",
          country: "US"
        }
      ]
    }
  },
  Observation: {
    name: 'Observation Resource',
    type: 'Clinical Resource', 
    description: 'Measurements and simple assertions made about a patient, device or other subject.',
    elements: [
      { name: 'status', description: 'registered | preliminary | final | amended', cardinality: '1..1', type: 'code' },
      { name: 'category', description: 'Classification of type of observation', cardinality: '0..*', type: 'CodeableConcept' },
      { name: 'code', description: 'Type of observation (code / type)', cardinality: '1..1', type: 'CodeableConcept' },
      { name: 'subject', description: 'Who and/or what the observation is about', cardinality: '0..1', type: 'Reference' },
      { name: 'encounter', description: 'Healthcare event during which this observation is made', cardinality: '0..1', type: 'Reference' },
      { name: 'effectiveDateTime', description: 'Clinically relevant time/time-period for observation', cardinality: '0..1', type: 'dateTime' },
      { name: 'valueQuantity', description: 'Actual result', cardinality: '0..1', type: 'Quantity' }
    ],
    relationships: [
      { description: 'References Patient as subject', resourceType: 'Patient' },
      { description: 'References Encounter for context', resourceType: 'Encounter' }
    ],
    icon: 'fa-chart-line',
    color: 'blue', 
    neighborhood: 'clinical',
    position: { x: 288, y: 48 },
    size: { width: 64, height: 96 },
    sampleJson: {
      resourceType: "Observation",
      id: "observation-456",
      status: "final",
      category: [
        {
          coding: [
            {
              system: "http://terminology.hl7.org/CodeSystem/observation-category",
              code: "vital-signs",
              display: "Vital Signs"
            }
          ]
        }
      ],
      code: {
        coding: [
          {
            system: "http://loinc.org",
            code: "8480-6",
            display: "Systolic blood pressure"
          }
        ]
      },
      subject: {
        reference: "Patient/patient-123"
      },
      effectiveDateTime: "2024-01-15T10:30:00Z",
      valueQuantity: {
        value: 120,
        unit: "mmHg",
        system: "http://unitsofmeasure.org",
        code: "mm[Hg]"
      }
    }
  },
  Condition: {
    name: 'Condition Resource',
    type: 'Clinical Resource',
    description: 'A clinical condition, problem, diagnosis, or other event, situation, issue, or clinical concept that has risen to a level of concern.',
    elements: [
      { name: 'clinicalStatus', description: 'active | recurrence | relapse | inactive | remission | resolved', cardinality: '0..1', type: 'CodeableConcept' },
      { name: 'verificationStatus', description: 'unconfirmed | provisional | differential | confirmed | refuted', cardinality: '0..1', type: 'CodeableConcept' },
      { name: 'category', description: 'problem-list-item | encounter-diagnosis', cardinality: '0..*', type: 'CodeableConcept' },
      { name: 'severity', description: 'Subjective severity of condition', cardinality: '0..1', type: 'CodeableConcept' },
      { name: 'code', description: 'Identification of the condition, problem or diagnosis', cardinality: '0..1', type: 'CodeableConcept' },
      { name: 'subject', description: 'Who has the condition?', cardinality: '1..1', type: 'Reference' }
    ],
    relationships: [
      { description: 'References Patient as subject', resourceType: 'Patient' },
      { description: 'Referenced by Encounters for context', resourceType: 'Encounter' }
    ],
    icon: 'fa-diagnoses',
    color: 'red',
    neighborhood: 'clinical', 
    position: { x: 160, y: 168 },
    size: { width: 64, height: 72 },
    sampleJson: {
      resourceType: "Condition",
      id: "condition-789",
      clinicalStatus: {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/condition-clinical",
            code: "active"
          }
        ]
      },
      verificationStatus: {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/condition-ver-status",
            code: "confirmed"
          }
        ]
      },
      category: [
        {
          coding: [
            {
              system: "http://terminology.hl7.org/CodeSystem/condition-category",
              code: "encounter-diagnosis"
            }
          ]
        }
      ],
      code: {
        coding: [
          {
            system: "http://snomed.info/sct",
            code: "38341003",
            display: "Hypertensive disorder"
          }
        ]
      },
      subject: {
        reference: "Patient/patient-123"
      },
      onsetDateTime: "2023-06-15"
    }
  },
  Encounter: {
    name: 'Encounter Resource',
    type: 'Administrative Resource',
    description: 'An interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.',
    elements: [
      { name: 'status', description: 'planned | arrived | triaged | in-progress | onleave | finished | cancelled', cardinality: '1..1', type: 'code' },
      { name: 'class', description: 'inpatient | outpatient | ambulatory | emergency', cardinality: '1..1', type: 'Coding' },
      { name: 'type', description: 'Specific type of encounter', cardinality: '0..*', type: 'CodeableConcept' },
      { name: 'subject', description: 'The patient or group present at the encounter', cardinality: '0..1', type: 'Reference' },
      { name: 'participant', description: 'List of participants involved in the encounter', cardinality: '0..*', type: 'BackboneElement' },
      { name: 'period', description: 'The start and end time of the encounter', cardinality: '0..1', type: 'Period' },
      { name: 'serviceProvider', description: 'The organization (facility) responsible for this encounter', cardinality: '0..1', type: 'Reference' }
    ],
    relationships: [
      { description: 'References Patient as subject', resourceType: 'Patient' },
      { description: 'References Organization as service provider', resourceType: 'Organization' },
      { description: 'Referenced by Observations for context', resourceType: 'Observation' }
    ],
    icon: 'fa-handshake',
    color: 'indigo',
    neighborhood: 'administrative',
    position: { x: 32, y: 48 },
    size: { width: 80, height: 80 },
    sampleJson: {
      resourceType: "Encounter",
      id: "encounter-abc",
      status: "finished",
      class: {
        system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        code: "AMB",
        display: "ambulatory"
      },
      type: [
        {
          coding: [
            {
              system: "http://snomed.info/sct",
              code: "185349003",
              display: "Encounter for check up"
            }
          ]
        }
      ],
      subject: {
        reference: "Patient/patient-123"
      },
      period: {
        start: "2024-01-15T09:00:00Z",
        end: "2024-01-15T10:00:00Z"
      },
      serviceProvider: {
        reference: "Organization/org-456"
      }
    }
  },
  Organization: {
    name: 'Organization Resource',
    type: 'Administrative Resource',
    description: 'A formally or informally recognized grouping of people or organizations formed for achieving some form of collective action.',
    elements: [
      { name: 'identifier', description: 'Identifies this organization across multiple systems', cardinality: '0..*', type: 'Identifier' },
      { name: 'active', description: 'Whether the organization record is still in active use', cardinality: '0..1', type: 'boolean' },
      { name: 'type', description: 'Kind of organization', cardinality: '0..*', type: 'CodeableConcept' },
      { name: 'name', description: 'Name used for the organization', cardinality: '0..1', type: 'string' },
      { name: 'alias', description: 'A list of alternate names that the organization is known as', cardinality: '0..*', type: 'string' },
      { name: 'telecom', description: 'A contact detail for the organization', cardinality: '0..*', type: 'ContactPoint' },
      { name: 'address', description: 'An address for the organization', cardinality: '0..*', type: 'Address' }
    ],
    relationships: [
      { description: 'Referenced by Encounters as service provider', resourceType: 'Encounter' },
      { description: 'References other Organizations as part of hierarchy', resourceType: 'Organization' }
    ],
    icon: 'fa-hospital',
    color: 'gray',
    neighborhood: 'administrative',
    position: { x: 288, y: 48 },
    size: { width: 64, height: 112 },
    sampleJson: {
      resourceType: "Organization",
      id: "org-456",
      active: true,
      type: [
        {
          coding: [
            {
              system: "http://terminology.hl7.org/CodeSystem/organization-type",
              code: "prov",
              display: "Healthcare Provider"
            }
          ]
        }
      ],
      name: "General Hospital",
      telecom: [
        {
          system: "phone",
          value: "555-0199",
          use: "work"
        }
      ],
      address: [
        {
          line: ["789 Hospital Drive"],
          city: "Medical City",
          state: "NY",
          postalCode: "12346",
          country: "US"
        }
      ]
    }
  },
  Coverage: {
    name: 'Coverage Resource',
    type: 'Financial Resource',
    description: 'Financial instrument which may be used to reimburse or pay for health care products and services.',
    elements: [
      { name: 'identifier', description: 'Business Identifier for the coverage', cardinality: '0..*', type: 'Identifier' },
      { name: 'status', description: 'active | cancelled | draft | entered-in-error', cardinality: '1..1', type: 'code' },
      { name: 'type', description: 'Coverage category such as medical or accident', cardinality: '0..1', type: 'CodeableConcept' },
      { name: 'policyHolder', description: 'Owner of the policy', cardinality: '0..1', type: 'Reference' },
      { name: 'subscriber', description: 'Subscriber to the policy', cardinality: '0..1', type: 'Reference' },
      { name: 'beneficiary', description: 'Plan beneficiary', cardinality: '1..1', type: 'Reference' },
      { name: 'period', description: 'Coverage start and end dates', cardinality: '0..1', type: 'Period' }
    ],
    relationships: [
      { description: 'References Patient as beneficiary', resourceType: 'Patient' },
      { description: 'Referenced by Claims for coverage', resourceType: 'Claim' }
    ],
    icon: 'fa-shield-alt',
    color: 'purple',
    neighborhood: 'financial',
    position: { x: 64, y: 48 },
    size: { width: 64, height: 64 },
    sampleJson: {
      resourceType: "Coverage",
      id: "coverage-123",
      status: "active",
      type: {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
            code: "EHCPOL",
            display: "extended healthcare"
          }
        ]
      },
      subscriber: {
        reference: "Patient/patient-123"
      },
      beneficiary: {
        reference: "Patient/patient-123"
      },
      period: {
        start: "2024-01-01",
        end: "2024-12-31"
      }
    }
  },
  Claim: {
    name: 'Claim Resource',
    type: 'Financial Resource',
    description: 'A provider issued list of professional services and products which have been provided, or are to be provided, to a patient which is sent to an insurer for reimbursement.',
    elements: [
      { name: 'identifier', description: 'Business Identifier for claim', cardinality: '0..*', type: 'Identifier' },
      { name: 'status', description: 'active | cancelled | draft | entered-in-error', cardinality: '1..1', type: 'code' },
      { name: 'type', description: 'Category or discipline', cardinality: '1..1', type: 'CodeableConcept' },
      { name: 'use', description: 'claim | preauthorization | predetermination', cardinality: '1..1', type: 'code' },
      { name: 'patient', description: 'The recipient of the products and services', cardinality: '1..1', type: 'Reference' },
      { name: 'created', description: 'Resource creation date', cardinality: '1..1', type: 'dateTime' },
      { name: 'provider', description: 'Party responsible for the claim', cardinality: '1..1', type: 'Reference' },
      { name: 'priority', description: 'Desired processing urgency', cardinality: '1..1', type: 'CodeableConcept' },
      { name: 'insurance', description: 'Patient insurance information', cardinality: '1..*', type: 'BackboneElement' },
      { name: 'item', description: 'Product or service provided', cardinality: '0..*', type: 'BackboneElement' }
    ],
    relationships: [
      { description: 'References Patient as patient', resourceType: 'Patient' },
      { description: 'References Coverage for insurance', resourceType: 'Coverage' },
      { description: 'References Organization as provider', resourceType: 'Organization' }
    ],
    icon: 'fa-file-invoice',
    color: 'yellow',
    neighborhood: 'financial',
    position: { x: 256, y: 48 },
    size: { width: 64, height: 80 },
    sampleJson: {
      resourceType: "Claim",
      id: "claim-789",
      status: "active",
      type: {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/claim-type",
            code: "professional"
          }
        ]
      },
      use: "claim",
      patient: {
        reference: "Patient/patient-123"
      },
      created: "2024-01-16T14:30:00Z",
      provider: {
        reference: "Organization/org-456"
      },
      priority: {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/processpriority",
            code: "normal"
          }
        ]
      },
      insurance: [
        {
          sequence: 1,
          focal: true,
          coverage: {
            reference: "Coverage/coverage-123"
          }
        }
      ]
    }
  }
};
