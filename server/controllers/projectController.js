import Project from '../models/Project.js';
import Task from '../models/Task.js';

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user.id });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching projects' });
  }
};

export const createProject = async (req, res) => {
  try {
    const { name, description, color } = req.body;
    const project = await Project.create({
      name,
      description,
      color,
      owner: req.user.id
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error creating project' });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { name, color } = req.body;
    
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { name, color },
      { returnDocument: after } 
    );

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error updating project' });
  }
};

export const deleteProject = async (req, res) => {
  try {
    await Task.deleteMany({ project: req.params.id });
    await Project.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    res.json({ message: 'Project and associated tasks deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting project' });
  }
};