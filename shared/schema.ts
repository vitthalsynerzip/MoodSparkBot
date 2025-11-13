import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Quote generation schemas
export const generateQuoteSchema = z.object({
  mood: z.enum(["happy", "sad", "anxious", "tired", "motivated", "stressed"]),
  customPrompt: z.string().optional(),
});

export type GenerateQuoteRequest = z.infer<typeof generateQuoteSchema>;

export interface GenerateQuoteResponse {
  quote: string;
  mood: string;
}
