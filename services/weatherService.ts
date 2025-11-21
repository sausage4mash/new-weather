import { GoogleGenAI } from "@google/genai";
import { WeatherData, WeatherDay } from "../types";

const extractJson = (text: string): any => {
  try {
    // Attempt to find JSON within markdown code blocks
    const match = text.match(/```json\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
      return JSON.parse(match[1]);
    }
    // Attempt to find raw array/object if no markdown
    const rawMatch = text.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);
    if (rawMatch && rawMatch[0]) {
      return JSON.parse(rawMatch[0]);
    }
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse JSON from Gemini response:", error);
    throw new Error("Invalid weather data format received.");
  }
};

export const fetchWeatherForecast = async (): Promise<WeatherData> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please provide a valid Gemini API Key.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Current date for context
  const today = new Date().toISOString().split('T')[0];

  const prompt = `
    Find the latest 5-day weather forecast for Isle of Wight, UK, starting from today (${today}).
    
    Return the data strictly as a JSON object with the following structure:
    {
      "location": "Isle of Wight, UK",
      "forecast": [
        {
          "date": "YYYY-MM-DD",
          "temp_max": number (Celsius),
          "temp_min": number (Celsius),
          "condition": "short description (e.g., Sunny, Partly Cloudy, Rain)",
          "wind": "speed and direction (e.g., 15 km/h SW)",
          "rain_chance": "percentage string (e.g., 20%)"
        }
      ]
    }
    
    Ensure there are exactly 5 days in the forecast array.
    Provide only the JSON. Do not write any introduction or conclusion.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const parsedData = extractJson(text);
    
    // Extract grounding sources if available
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web ? { title: chunk.web.title, uri: chunk.web.uri } : null)
      .filter((s: any) => s !== null) || [];

    // Basic validation
    if (!parsedData.forecast || !Array.isArray(parsedData.forecast)) {
      throw new Error("Malformed weather data structure.");
    }

    return {
      ...parsedData,
      sources,
    };

  } catch (error) {
    console.error("Weather fetch error:", error);
    throw error;
  }
};