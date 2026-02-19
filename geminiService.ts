
import { GoogleGenAI } from "@google/genai";
import { Protocol } from "../types";

// Always use a named parameter and obtain API key strictly from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function aiSearchProtocols(query: string, protocols: Protocol[]): Promise<Protocol[]> {
  if (!query) return protocols;

  try {
    // Using gemini-3-pro-preview for complex reasoning and STEM-related search tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are an expert scientific search assistant. 
      Given the search query: "${query}"
      And the following list of research protocols (Subject and Body):
      ${protocols.map((p, i) => `ID ${p.id}: ${p.subject} - ${p.body}`).join('\n')}
      
      Identify the most relevant protocols. 
      Return ONLY a comma-separated list of IDs in order of relevance. 
      If none are relevant, return an empty string.`,
      config: {
        temperature: 0.1,
      },
    });

    // Access text property directly from GenerateContentResponse
    const text = response.text?.trim();
    if (!text) return protocols.filter(p => 
      p.subject.toLowerCase().includes(query.toLowerCase()) || 
      p.body.toLowerCase().includes(query.toLowerCase())
    );

    const relevantIds = text.split(',').map(id => id.trim());
    return relevantIds
      .map(id => protocols.find(p => p.id === id))
      .filter((p): p is Protocol => p !== undefined);
  } catch (error) {
    console.error("AI Search failed:", error);
    return protocols.filter(p => 
      p.subject.toLowerCase().includes(query.toLowerCase()) || 
      p.body.toLowerCase().includes(query.toLowerCase())
    );
  }
}
