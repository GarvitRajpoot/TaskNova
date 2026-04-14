import Task from '../models/Task.js';
import { GoogleGenAI } from '@google/genai';
import Activity from '../models/Activity.js';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getTasks = async (req, res) => {
  try {
    const { projectId } = req.query; // We will send this from React
    
    if (!projectId) {
      return res.status(400).json({ message: "Project ID is required" });
    }

    const tasks = await Task.find({ 
      project: projectId, 
      owner: req.user.id 
    }).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { status },
      { returnDocument: 'after' }
    );

    await Activity.create({
      user: req.user.id,
      action: `moved to ${status}`,
      target: task.title,
      project: task.project
    });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update' });
  }
};

export const generateTasksWithAI = async (req, res) => {
  const { goal } = req.body;
  
  try {
    const prompt = `Break down this project goal into 3 actionable tasks: "${goal}". 
    Return ONLY a valid JSON array of objects. Do not use markdown blocks.
    Each object must have exactly these keys: "title" (string), "description" (string), "priority" (must be "Low", "Medium", or "High").`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });

    const cleanJson = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
    const generatedTasks = JSON.parse(cleanJson);

    const tasksToSave = generatedTasks.map(task => ({ ...task, owner: req.user.id }));
    const savedTasks = await Task.insertMany(tasksToSave);

    res.json(savedTasks);
  } catch (error) {
    console.error("Generation Error:", error);
    res.status(500).json({ message: 'AI failed to generate tasks' });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, priority, projectId } = req.body;

    const newTask = await Task.create({
      title,
      description,
      priority,
      status: 'Pending',
      owner: req.user.id,
      project: projectId 
    });

    res.status(201).json(newTask);
  } catch (error) {
    console.error("Task Creation Error:", error);
    res.status(500).json({ message: 'Failed to create task' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete task' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id }, 
      { $set: req.body }, 
      { returnDocument: 'after', runValidators: true } 
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(updatedTask); 

  } catch (error) {
    console.error("Backend crash during update:", error);
    res.status(500).json({ message: error.message });
  }
};