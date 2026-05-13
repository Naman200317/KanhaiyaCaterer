import mongoose, { Schema, model, models } from 'mongoose';

export interface IAiMenu {
  name: string;
  phone: string;
  eventType: string;
  guestCount: number;
  budgetRange?: string;
  foodPreference: string;
  serviceStyle: string;
  specialRequirements?: string;
  generatedMenu: {
    starters: string[];
    mainCourse: string[];
    desserts: string[];
    chaupati: string[];
    liveCounters: string[];
    mocktails: string[];
    perPlateCost?: string;
    totalBudget?: string;
    tips: string[];
  };
  createdAt: Date;
}

const AiMenuSchema = new Schema<IAiMenu>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  eventType: { type: String, required: true },
  guestCount: { type: Number, required: true },
  budgetRange: { type: String },
  foodPreference: { type: String, required: true },
  serviceStyle: { type: String, required: true },
  specialRequirements: { type: String },
  generatedMenu: {
    starters: [String],
    mainCourse: [String],
    desserts: [String],
    chaupati: [String],
    liveCounters: [String],
    mocktails: [String],
    perPlateCost: String,
    totalBudget: String,
    tips: [String],
  },
  createdAt: { type: Date, default: Date.now },
});

export const AiMenuSuggestion = models.AiMenuSuggestion || model<IAiMenu>('AiMenuSuggestion', AiMenuSchema);
