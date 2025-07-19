import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // FHIR Resources API endpoints
  app.get('/api/fhir/resources', async (req, res) => {
    try {
      // Since we're using static data, we'll return the resource types
      const resourceTypes = [
        'Patient', 'Observation', 'Condition', 'Procedure',
        'Encounter', 'Appointment', 'Organization',
        'Coverage', 'Claim'
      ];
      res.json(resourceTypes);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch FHIR resources' });
    }
  });

  app.get('/api/fhir/resources/:resourceType', async (req, res) => {
    try {
      const { resourceType } = req.params;
      // For this demo, we're using static data from the frontend
      // In a real application, this would fetch from a FHIR server
      res.json({ 
        message: `This would return ${resourceType} resource details from a FHIR server`,
        resourceType 
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch resource details' });
    }
  });

  app.get('/api/fhir/neighborhoods', async (req, res) => {
    try {
      const neighborhoods = [
        {
          id: 'clinical',
          name: 'Clinical District',
          description: 'Patient care and clinical data',
          resources: ['Patient', 'Observation', 'Condition', 'Procedure']
        },
        {
          id: 'administrative', 
          name: 'Administrative District',
          description: 'Healthcare administration',
          resources: ['Encounter', 'Appointment', 'Organization']
        },
        {
          id: 'financial',
          name: 'Financial District', 
          description: 'Billing and coverage',
          resources: ['Coverage', 'Claim']
        }
      ];
      res.json(neighborhoods);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch neighborhoods' });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'FHIR Town API is running' });
  });

  const httpServer = createServer(app);
  return httpServer;
}
