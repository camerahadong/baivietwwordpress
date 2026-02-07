import { GoogleGenAI } from "@google/genai";

// Initialize the client
// NOTE: In a real app, ensure process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLessonContent = async (lessonTitle: string, seriesTitle: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are an expert Marathon Coach and Sports Scientist. 
        Write a detailed, structured, and engaging guide/article in VIETNAMESE language for a topic titled "${lessonTitle}" which is part of the series "${seriesTitle}".
        
        Guidelines:
        - Write in VIETNAMESE.
        - Use Markdown format.
        - Include a brief introduction.
        - If the topic involves training, provide specific examples of workouts.
        - If the topic involves nutrition, provide specific food examples.
        - Use bolding for key terms.
        - Keep the tone professional, motivating, and authoritative.
        - Structure with H2 (##) and H3 (###) headers.
        - Do not include the H1 title (it's handled by the UI).
        - Keep it concise (approx 300-600 words).
      `,
    });
    return response.text || "Tạo nội dung thất bại.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `
## Lỗi tải nội dung

Chúng tôi không thể tạo nội dung AI cho bài học này ngay lúc này. Điều này có thể do:

1. Thiếu API Key hoặc không hợp lệ.
2. Bạn đang ngoại tuyến.

**Nội dung demo:**

Chào mừng đến với **${lessonTitle}**. Trong phần này, chúng ta sẽ khám phá các khái niệm cốt lõi.

*   **Khái niệm 1**: Sự kiên trì là chìa khóa.
*   **Khái niệm 2**: Lắng nghe cơ thể bạn.

Vui lòng kiểm tra cấu hình và thử lại.
    `;
  }
};