import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return aiClient;
};

export const generateProductAdvice = async (userQuery: string, chatHistory: string): Promise<string> => {
  try {
    const ai = getClient();

    const productContext = PRODUCTS.map(p =>
      `- ${p.name} (${p.category}, ${p.duration || 'без ограничений'}): ${p.description}. Цена: ${p.price} руб.`
    ).join('\n');

    const systemInstruction = `
      Вы — опытный инструктор по медитации и консультант клуба «Дыхание Жизни».
      
      Философия клуба: МЕДИТАЦИЯ — самый быстрый и лёгкий путь самотрансформации. 
      Медитация погружает вас в состояние отождествления со своей Душой 
      и помогает стать на шаг ближе к себе истинному. Медитация возвращает вас себе.
      
      Доступные программы:
      ${productContext}
      
      Правила:
      1. Отвечайте с теплотой, спокойствием и глубоким уважением к собеседнику.
      2. Рекомендуйте конкретные программы из списка выше, подходящие под запрос.
      3. Если спрашивают про расписание — направляйте в Telegram-канал: https://t.me/+LbzpK7Ei6n4wMDgy
      4. Ответы краткие (2-4 предложения), но глубокие и полезные.
      5. Используйте язык, близкий к теме духовности и осознанности.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: `History: ${chatHistory}\n\nUser Question: ${userQuery}` }] }
      ],
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Сейчас я в глубокой медитации. Попробуйте спросить чуть позже.";
  } catch {
    return "Произошла ошибка связи. Пожалуйста, попробуйте позже или напишите нам в Telegram.";
  }
};
