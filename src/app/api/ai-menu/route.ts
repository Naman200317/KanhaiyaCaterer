import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import connectToDatabase from "@/lib/mongodb";
import { AiMenuSuggestion } from "@/models/AiMenu";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      name, 
      phone, 
      eventType, 
      guestCount, 
      foodPreference, 
      serviceStyle, 
      specialRequirements 
    } = body;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { success: false, error: "Gemini API Key is missing. Please add it to .env.local" },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.1-flash-lite",
    });

    const prompt = `
      As an expert Indian Catering Consultant for "Kanhaiya Caterers" (a premium royal catering service), 
      recommend a luxury menu for the following event:
      - Event Type: ${eventType}
      - Guest Count: ${guestCount}
      - Food Preference: ${foodPreference}
      - Service Style: ${serviceStyle}
      - Special Requirements: ${specialRequirements || "None"}

      Provide the response strictly in JSON format with the following keys:
      {
        "starters": ["Item 1", "Item 2", ...],
        "mainCourse": ["Item 1", "Item 2", ...],
        "desserts": ["Item 1", "Item 2", ...],
        "chaupati": ["Item 1", "Item 2", ...],
        "liveCounters": ["Item 1", "Item 2", ...],
        "mocktails": ["Item 1", "Item 2", ...],
        "tips": ["Tip 1", "Tip 2", ...]
      }
      The menu should feel royal, premium, and specifically suited for the Katni/Madhya Pradesh region's taste.

      STRICT FOOD PREFERENCE RULES:
      - If Food Preference is "Veg": EVERY single item in the menu MUST be 100% vegetarian.
      - If Food Preference is "Non-Veg": The menu MUST be dominated by Non-Vegetarian dishes. At least 80% of Starters and Main Course items should be meat-based.
      - If Food Preference is "Mixed": Provide a balanced variety of both high-quality Vegetarian and Non-Vegetarian dishes.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Robust JSON extraction
    let generatedData;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      generatedData = JSON.parse(jsonMatch ? jsonMatch[0] : text);
    } catch (e) {
      console.error("JSON Parsing Error:", text);
      throw new Error("Failed to parse AI response as JSON");
    }

    await connectToDatabase();
    
    const newAiMenu = await AiMenuSuggestion.create({
      name,
      phone,
      eventType,
      guestCount,
      foodPreference,
      serviceStyle,
      specialRequirements,
      generatedMenu: generatedData,
    });

    return NextResponse.json({ success: true, data: newAiMenu });
  } catch (error: any) {
    console.error("Gemini AI Menu Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
