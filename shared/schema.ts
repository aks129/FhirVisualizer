import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const fhirResources = pgTable("fhir_resources", {
  id: serial("id").primaryKey(),
  resourceType: text("resource_type").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  neighborhood: text("neighborhood").notNull(),
  sampleJson: text("sample_json").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertFhirResourceSchema = createInsertSchema(fhirResources).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type FhirResource = typeof fhirResources.$inferSelect;
export type InsertFhirResource = z.infer<typeof insertFhirResourceSchema>;
