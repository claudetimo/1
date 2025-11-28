
import { GoogleGenAI } from "@google/genai";
import type { NextApiRequest, NextApiResponse } from 'next';

// Mock responses for "complexity" check logic, migrated from client
const RANDOM_RESPONSES = [
  "我只是个小模型，这个问题太深奥了！🤯",
  "要不你去问问教授？🎓",
  "Error 418: 我是一个茶壶。🫖",
  "太长不看？给你个饼干吧。🍪",
  "我的神经通路被猫咪视频堵住了，稍后再试。",
  "系统过载：复杂度 > 9000。🔥",
  "观点很有趣！但我更想聊聊今晚吃什么。🍕",
  "处理中... 处理中... 算了，我放弃。🤷‍♂️"
];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // 1. Complexity Check (Simulated)
  if (message.length > 60) {
    // Simulate thinking delay
    await new Promise(resolve => setTimeout(resolve, 800));
    const randomIdx = Math.floor(Math.random() * RANDOM_RESPONSES.length);
    return res.status(200).json({ response: RANDOM_RESPONSES[randomIdx] });
  }

  // 2. Real AI Call
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing on server.");
    return res.status(500).json({ response: "错误：服务器未配置 API Key。" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using generateContent for a stateless simple interaction.
    // In a full app, you might pass `history` from the client in req.body.
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: "你是一个专门为大学生服务的'小模型AI'助手。请用简体中文回答。保持回答简短、有力，适当使用网络俚语或表情符号。每次回答不超过2句话。",
      },
    });

    const text = result.text || "抱歉，我无法生成回复。";
    return res.status(200).json({ response: text });

  } catch (error) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ response: "抱歉，连接大学服务器时出现问题 (AI 错误)。" });
  }
}
