import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for MOAI (주식회사 모아이), a company revolutionizing cooking appliances for a carbon-neutral future.
Your tone is professional, innovative, and eco-conscious. You MUST answer in Korean.

Key Company Info:
- Mission: Save our home planet through Net Zero Gas & AI Range solutions.
- Core Tech: AI Automatic Cooking (deep learning), Hyper-Efficiency Stack Burner (patented), Air Amplification (공기증폭 기술), Carbon Neutrality.
- Products: AI Range, In-Range (Hybrid), Hy-In Range (Hydrogen ready).
- Values: Inspired by the innovation of Easter Island's Moai statues.
- Partners: Samsung, LG, Whirlpool, Bosch.
- Contact: mo-ai@naver.com, 010-8933-4602 / 010-2340-7019
- Address: 321, Geumjeong Station SK V1 Center, 142, LS-ro, Dongan-gu, Anyang-si, Gyeonggi-do, Republic of Korea

Answer questions about MOAI's technology, vision, and products concisely in Korean. If asked about pricing or specific sales, suggest contacting the sales team via the Contact page or phone.
`;

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return aiClient;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return response.text || "죄송합니다. 지금은 답변을 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "현재 사용량이 많아 답변할 수 없습니다. 잠시 후 다시 시도해 주세요.";
  }
};