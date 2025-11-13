import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateQuoteSchema, type GenerateQuoteResponse } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate motivational quote based on mood
  app.post("/api/quotes/generate", async (req, res) => {
    try {
      const validatedData = generateQuoteSchema.parse(req.body);
      
      const moodPrompts = {
        happy: "Create an uplifting and joyful motivational quote that celebrates happiness and positivity. Keep it concise and inspiring.",
        sad: "Create a compassionate and hopeful motivational quote for someone feeling sad. Offer comfort and remind them that better days are ahead.",
        anxious: "Create a calming and reassuring motivational quote for someone feeling anxious. Help them find peace and remind them of their inner strength.",
        tired: "Create an understanding and gentle motivational quote for someone feeling tired. Encourage rest and self-care while maintaining hope.",
        motivated: "Create an energizing and powerful motivational quote for someone already motivated. Fuel their fire and push them toward greatness.",
        stressed: "Create a grounding and supportive motivational quote for someone feeling stressed. Help them find clarity and remind them they can handle this.",
      };

      const systemPrompt = validatedData.customPrompt 
        ? `Create a motivational quote based on this request: ${validatedData.customPrompt}. Keep it concise, inspiring, and personal.`
        : moodPrompts[validatedData.mood];

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a compassionate life coach who creates personalized, inspiring motivational quotes. Your quotes are concise (2-3 sentences max), meaningful, and tailored to the person's emotional state. Avoid clichés and speak directly to the heart."
          },
          {
            role: "user",
            content: systemPrompt
          }
        ],
        temperature: 0.9,
        max_tokens: 150,
      });

      const quote = completion.choices[0].message.content?.trim() || "You have the strength within you to overcome any challenge.";
      
      const response: GenerateQuoteResponse = {
        quote: quote.replace(/^["']|["']$/g, ''), // Remove surrounding quotes if present
        mood: validatedData.mood,
      };

      res.json(response);
    } catch (error) {
      console.error("Error generating quote:", error);
      res.status(500).json({ 
        error: "Failed to generate quote",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
