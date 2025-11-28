
// Client-side service that talks to our Next.js API routes
// This ensures the API_KEY remains secure on the server

export const initializeGemini = () => {
  // No-op: Initialization happens on the server side now
  console.log("Gemini Service: Ready to communicate with backend.");
};

export const getGeminiResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: userMessage }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.response || "抱歉，连接服务器时出现问题。";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "抱歉，暂时无法连接到 AI 服务。";
  }
};

export const generateAIImage = async (prompt: string): Promise<string | null> => {
  try {
    const response = await fetch('/api/image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
        return null;
    }

    const data = await response.json();
    return data.imageUrl || null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};

export const resetSession = () => {
  // Session management is now stateless or handled by the backend if expanded.
  // For this implementation, we don't need to clear client-side SDK objects.
};
