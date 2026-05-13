const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config({ path: ".env.local" });

async function checkGeminiModels() {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();
    if (data.models) {
      const geminiModels = data.models.filter(m => m.name.includes("gemini"));
      console.log("Gemini Models Found:", geminiModels.map(m => m.name));
    } else {
      console.log("No models field found in response:", data);
    }
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}

checkGeminiModels();
