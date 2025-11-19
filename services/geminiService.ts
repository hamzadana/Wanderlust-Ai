import { GoogleGenAI } from "@google/genai";
import { Itinerary, UserPreferences } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateItinerary = async (
  city: string,
  prefs: UserPreferences
): Promise<Itinerary> => {
  const modelId = 'gemini-2.5-flash';

  const prompt = `
    Create a detailed ${prefs.duration}-day travel itinerary for ${city}.
    The user's travel style is "${prefs.travelStyle}".
    Budget: ${prefs.budget}.
    Companions: ${prefs.companions}.

    Use Google Maps and Google Search to find real, highly-rated, and currently open places relevant to this style.
    
    You must return the response in a strict JSON format wrapped in \`\`\`json ... \`\`\` code blocks.
    
    The JSON structure must be:
    {
      "city": "${city}",
      "summary": "A brief 2-sentence overview of the trip vibe.",
      "days": [
        {
          "day": 1,
          "title": "Theme of the day (e.g. Historic Center Exploration)",
          "activities": [
            {
              "time": "09:00 AM",
              "title": "Name of place or activity",
              "description": "Short description of what to do there.",
              "location": "Address or Area name",
              "imageKeyword": "Single word to search for an image (e.g. 'coffee', 'museum', 'park')"
            }
            // ... 3-4 activities per day
          ]
        }
        // ... repeat for ${prefs.duration} days
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }, { googleSearch: {} }],
        // Note: responseSchema/MimeType are not supported with tools in some versions/models yet,
        // so we parse the text manually from the Markdown block.
      },
    });

    const text = response.text || '';
    
    // Extract JSON from markdown code blocks
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```([\s\S]*?)```/);
    let jsonStr = jsonMatch ? jsonMatch[1] : text;
    
    // Clean up any potential non-JSON debris if the regex missed
    jsonStr = jsonStr.trim();

    let data: Itinerary;
    try {
      data = JSON.parse(jsonStr);
    } catch (e) {
      console.error("Failed to parse JSON", e);
      // Fallback mock data if parsing fails to avoid app crash
      data = {
        city,
        summary: "We couldn't auto-generate the full details, but here is a skeleton plan.",
        days: []
      };
    }

    // Extract Grounding Metadata
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const links: { title: string; uri: string; type: 'map' | 'search' }[] = [];

    groundingChunks.forEach((chunk: any) => {
      if (chunk.web?.uri) {
        links.push({ title: chunk.web.title || 'Web Source', uri: chunk.web.uri, type: 'search' });
      }
      if (chunk.maps?.placeAnswerSources) {
          // Sometimes maps data is nested here depending on the query type
      }
      // Direct map resource check (varies by exact API version, handling general case)
    });
    
    // In the newest API, Maps grounding chunks might just be referenced. 
    // We will construct a "Source" list if available.
    
    data.groundingLinks = links;

    return data;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
