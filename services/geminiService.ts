import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (transactions: Transaction[], userQuery: string): Promise<string> => {
  try {
    const transactionSummary = JSON.stringify(transactions.map(t => ({
      date: t.date,
      type: t.type,
      category: t.category,
      amount: t.amount,
      desc: t.description
    })));

    const prompt = `
      Actúa como un asesor financiero experto personal.
      Aquí están mis transacciones recientes en formato JSON:
      ${transactionSummary}

      El usuario pregunta: "${userQuery}"

      Analiza los datos y responde de manera concisa, amigable y útil. 
      Si el usuario pide un resumen, dáselo. Si pide consejos de ahorro, basa tu respuesta en los patrones de gasto provistos.
      Usa formato Markdown para resaltar números importantes.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Lo siento, no pude generar un análisis en este momento.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Hubo un error al conectar con la inteligencia artificial. Por favor intenta más tarde.";
  }
};

export const autoCategorize = async (description: string): Promise<string> => {
  try {
     const prompt = `
      Categoriza la siguiente transacción financiera en una sola palabra clave de esta lista:
      [Alimentación, Transporte, Vivienda, Salario, Entretenimiento, Salud, Compras, Servicios, Otros].
      
      Descripción: "${description}"
      
      Responde SOLO con la categoría.
    `;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || "Otros";
  } catch (e) {
    return "Otros";
  }
}