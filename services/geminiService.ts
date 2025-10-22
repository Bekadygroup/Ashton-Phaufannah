
import { GoogleGenAI, Type } from "@google/genai";
import type { TrafficPrediction } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    travelTime: {
      type: Type.STRING,
      description: "Le temps de trajet estimé, ex: '45 minutes'."
    },
    congestionLevel: {
      type: Type.STRING,
      enum: ['Faible', 'Modéré', 'Élevé'],
      description: "Le niveau de congestion du trafic."
    },
    summary: {
      type: Type.STRING,
      description: "Un bref résumé des conditions de circulation attendues."
    },
    alternativeRoute: {
      type: Type.OBJECT,
      description: "Une suggestion d'itinéraire alternatif si pertinent. Sinon, ne pas inclure cette propriété.",
      nullable: true,
      properties: {
        name: {
          type: Type.STRING,
          description: "Le nom de l'itinéraire alternatif, ex: 'Via A86'."
        },
        travelTime: {
          type: Type.STRING,
          description: "Le temps de trajet estimé pour l'itinéraire alternatif."
        },
        summary: {
          type: Type.STRING,
          description: "Un bref résumé des avantages de cet itinéraire."
        }
      }
    }
  },
  required: ['travelTime', 'congestionLevel', 'summary']
};

export const getTrafficPrediction = async (start: string, destination: string): Promise<TrafficPrediction> => {
  const prompt = `
    Analyse et prédis les conditions de circulation actuelles et à venir pour un trajet entre "${start}" et "${destination}".
    Fournis les informations suivantes de manière concise et claire :
    1.  Le temps de trajet principal estimé.
    2.  Le niveau de congestion général (choisir entre 'Faible', 'Modéré', 'Élevé').
    3.  Un résumé de 2-3 phrases sur les conditions (travaux, accidents, zones denses).
    4.  Si un itinéraire alternatif est significativement meilleur, propose-le. Sinon, ignore cette partie.
    
    Réponds uniquement au format JSON en respectant le schéma fourni.
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    // Validate the parsed data against the expected type
    if (typeof parsedData.travelTime !== 'string' ||
        !['Faible', 'Modéré', 'Élevé'].includes(parsedData.congestionLevel) ||
        typeof parsedData.summary !== 'string') {
        throw new Error("Invalid data structure received from API");
    }

    return parsedData as TrafficPrediction;

  } catch (error) {
    console.error("Error fetching traffic prediction from Gemini API:", error);
    throw new Error("Failed to get traffic prediction.");
  }
};
