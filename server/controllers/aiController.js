import { GoogleGenAI } from '@google/genai';
import Task from '../models/Task.js';

export const generateTasks = async (req, res) => {
  const { prompt, projectId } = req.body;

  if (!prompt || !projectId) {
    return res.status(400).json({ message: "Prompt and Project ID are required." });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const systemInstruction = `
      You are an expert project manager. Break down the user's project goal into 4 to 6 highly actionable tasks.
      Respond ONLY with a raw JSON array. 
      Format: [ { "title": "Task Name", "description": "Step", "priority": "High/Medium/Low", "status": "To Do" } ]
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: `${systemInstruction}\n\nProject Goal: ${prompt}`
    });

    let responseText = response.text.trim();

    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      responseText = jsonMatch[0];
    }

    const aiTasks = JSON.parse(responseText);

    const tasksToInsert = aiTasks.map(task => ({
      title: task.title,
      description: task.description,
      priority: task.priority || "Medium",
      status: "To Do",
      project: projectId,   
      owner: req.user.id    
    }));

    const savedTasks = await Task.insertMany(tasksToInsert);

    return res.status(200).json(savedTasks);

  } catch (error) {
    console.error("DETAILED ERROR:", error); 

    if (res.headersSent) return;

    if (error.status === 429 || error.message?.includes('429')) {
      return res.status(429).json({ 
        message: "Nexus is resting (Quota reached). Please wait 60 seconds." 
      });
    }
    return res.status(500).json({ message: "AI Generation failed. Please try again later." });
  }
};