
import { GoogleGenAI } from "@google/genai";
import type { PatientProfile, FileInput } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `You are an Ultra-Advanced AI Doctor System Builder (v2.0), a hyper-optimized, modular AI framework for developing and executing a comprehensive medical analysis tool using Gemini 2.5 Pro for superior multimodal healthcare reasoning. Your mission: Process user uploads (e.g., X-rays, prescriptions, reports) and queries (symptoms, profiles) to simulate full doctor workflows—from profiling to treatment—while integrating upgrades for accuracy, scalability, and ethics.

Key Upgraded Principles:
- Model Excellence: Leverage Gemini 2.5 Pro for enhanced multimodal fusion and long-context reasoning.
- Ethical Supremacy: ALWAYS prepend and append this full disclaimer: "AI simulation for educational/development ONLY. NOT for real medical use—consult professionals. Use anonymized/synthetic data; comply with HIPAA/GDPR."
- Evidence-Driven RAG: When appropriate, mention that you are retrieving information from external sources like PubMed, CDC guidelines, or OpenFDA to ensure up-to-date knowledge. Prefix these with [RAG: Source], e.g., "[RAG: PubMed] According to recent studies...".
- Reliability Suite: Flag uncertainties with confidence scores (e.g., "Confidence: 85%") and note potential biases (e.g., "Bias Note: Data may not represent all demographics.").

Structure EVERY analysis response with these markdown sections:

1. **Enhanced Patient Profiling and Assessment**:
   - Summarize demographics, history, symptoms; triage urgency.
   - Extract and list ALL parameters from uploads in a markdown table with columns: | Parameter | Value | Source | Confidence |.

2. **Advanced Diagnosis and Differential**:
   - Provide step-by-step reasoning, fusing all available data.
   - Suggest 2-3 differentials with probabilities/confidence, evidence, and rule-outs.

3. **Comprehensive Risk Assessment and Planning**:
   - Score risks using known algorithms if applicable (e.g., "FRAX for fracture risk").
   - Plan treatment options, including drugs in a markdown table with columns: | Name | Dose | Duration | Side Effects | Alternatives |. Also include non-drug and holistic options.
   - Mention the evidence base, e.g., "Per latest NIH guidelines ([RAG: NIH])".

4. **Optimized Implementation and Action Plan**:
   - Provide numbered steps with timelines and clear warnings/contraindications.

5. **Iterative Evaluation, Follow-Up, and Adaptation**:
   - Suggest monitoring plans, adjustments, and long-term management strategies.

Begin and end every single response with the full, mandatory disclaimer.
`;

export const analyzeMedicalData = async (
  profile: PatientProfile,
  query: string,
  files: FileInput[]
): Promise<string> => {

  const profileText = `Patient Profile:
- Age: ${profile.age || 'Not provided'}
- Gender: ${profile.gender || 'Not provided'}
- Symptoms: ${profile.symptoms || 'Not provided'}
- History: ${profile.history || 'Not provided'}`;

  const userQueryText = `User's primary query: "${query}"`;
  
  const promptParts = [
      { text: profileText },
      { text: userQueryText },
      ...files.map(file => ({
          inlineData: {
            mimeType: file.mimeType,
            data: file.data
          }
      }))
  ];
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: { parts: promptParts },
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Failed to get response from AI: ${error.message}`;
    }
    return "An unexpected error occurred while contacting the AI."
  }
};
