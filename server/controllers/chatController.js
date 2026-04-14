import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getSmartSuggestions = async (req, res) => {
  const { query, contextData } = req.body;
  
  try {
    let taskSummary = "No tasks currently on the board.";
    
    if (contextData && contextData.length > 0) {
      taskSummary = contextData.map(t => 
        `- [${t.status.toUpperCase()}] ${t.title} (Priority: ${t.priority})`
      ).join('\n');
    }

    const prompt = `You are "Nexus", a highly intelligent, friendly, and concise Project Management AI inside the "TaskNova" app. 
    
    Here are the tasks currently on their board:
    ${taskSummary}

    The user says: "${query}"

    INSTRUCTIONS:
    1. GREETINGS: If the user just says hi or makes small talk, respond warmly and ask how you can help them prioritize their board today.
    2. ANALYSIS: If the user asks about their workload, priorities, or what to do next, analyze the provided task list. Highlight "High" priority tasks.
    3. FORMATTING: Use Markdown (bolding, bullet points) to make your response easy to read.
    4. BREVITY: Keep your responses concise (2-3 short paragraphs max). Never hallucinate tasks that are not on the board.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', 
        contents: prompt,
    });
    
    res.json({ reply: response.text });

  } catch (error) {
    console.error("Chatbot Error:", error);
    
    if (error.status === 503 || error.message.includes("503")) {
      return res.json({ 
        reply: "Nexus is experiencing heavy traffic right now! 🚦 Give me a few seconds to catch my breath and try asking again." 
      });
    }

    res.status(500).json({ message: 'AI generation failed', error: error.message });
  }
};