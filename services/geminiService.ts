
import { GoogleGenAI, Type } from "@google/genai";

export interface IntegratedPlanOutput {
  title: string;
  grade: string;
  originalObjectives: string;
  digitalObjectives: string[];
  explanation: string;
}

export const generateIntegratedObjectives = async (subject: string, rawContent: string): Promise<IntegratedPlanOutput> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
Dựa trên Công văn 3456/BGDĐT-GDPT về Khung năng lực số (NLS), hãy phân tích nội dung "Phụ lục 3" (Kế hoạch bài dạy) sau đây và đề xuất tích hợp mục tiêu Năng lực số.

MÔN HỌC: ${subject}
NỘI DUNG PHỤ LỤC 3:
${rawContent}

NHIỆM VỤ:
1. Trích xuất Tên bài học, Khối lớp từ nội dung trên.
2. Trích xuất tóm tắt các Mục tiêu hiện tại của bài học.
3. Đề xuất 2-3 mục tiêu Năng lực số cụ thể, phù hợp với trình độ học sinh và nội dung bài học.
4. Mục tiêu NLS phải viết theo mẫu: "Học sinh [động từ năng lực]... [nội dung số]... [ngữ cảnh bài học]".

YÊU CẦU ĐỊNH DẠNG JSON TRẢ VỀ:
{
  "title": "Tên bài học trích xuất được",
  "grade": "Khối lớp trích xuất được",
  "originalObjectives": "Tóm tắt mục tiêu hiện tại",
  "digitalObjectives": ["Mục tiêu NLS 1", "Mục tiêu NLS 2"],
  "explanation": "Giải thích ngắn gọn lựa chọn này dựa trên CV 3456"
}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            grade: { type: Type.STRING },
            originalObjectives: { type: Type.STRING },
            digitalObjectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            explanation: { type: Type.STRING }
          },
          required: ["title", "grade", "digitalObjectives"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as IntegratedPlanOutput;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
