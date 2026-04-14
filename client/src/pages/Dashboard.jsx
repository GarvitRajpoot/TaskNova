import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import '../components/Chatbot.css';
import { Sparkles, AlertCircle, CheckCircle } from 'lucide-react'; // Added icons for Toast

import Header from '../components/Layout/Header';
import Sidebar from '../components/Layout/Sidebar';
import StatsBar from '../components/Layout/StatsBar';
import KanbanBoard from '../components/Kanban/KanbanBoard';
import TaskSidebar from '../components/TaskSidebar';
import Chatbot from '../components/Chatbot';

import TaskModal from '../components/Modals/TaskModal';
import DeleteConfirmModal from '../components/Modals/DeleteConfirmModal';
import ProjectModal from '../components/Modals/ProjectModal';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  
  const [editingTask, setEditingTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null); 

  const [toast, setToast] = useState({ show: false, message: '', type: 'error' });

  const token = localStorage.getItem('token');
  const config = { headers: { Authorization: `Bearer ${token}` } };

  const showToast = (message, type = 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'error' });
    }, 4000);
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/projects', config);
        setProjects(res.data);
        if (res.data.length > 0) setActiveProjectId(res.data[0]._id);
      } catch (err) { console.error(err); }
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    if (!activeProjectId) {
      setTasks([]); 
      return;
    }
    const fetchTasks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/tasks?projectId=${activeProjectId}`, config);
        setTasks(res.data);
      } catch (err) { console.error(err); }
    };
    fetchTasks();
  }, [activeProjectId]);

  useEffect(() => {
    if (isDarkMode) {
        document.documentElement.classList.add('dark-mode');
        document.body.classList.add('dark-mode');
    } else {
        document.documentElement.classList.remove('dark-mode');
        document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const handleDrop = async (e, newStatus) => {
    const taskId = e.dataTransfer.getData("taskId");
    setTasks(prev => prev.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
    try {
      await axios.put(`http://localhost:5000/api/tasks/${taskId}`, { status: newStatus }, config);
    } catch (err) { console.error(err); }
  };

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        const res = await axios.put(`http://localhost:5000/api/tasks/${editingTask._id}`, taskData, config);
        setTasks(prev => prev.map(t => t._id === editingTask._id ? res.data : t));
      } else {
        const res = await axios.post('http://localhost:5000/api/tasks', { ...taskData, projectId: activeProjectId }, config);
        setTasks(prev => [res.data, ...prev]);
      }
      setIsModalOpen(false);
    } catch (err) { console.error(err); }
  };

  const handleCreateProject = async (projectData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/projects', projectData, config);
      setProjects([...projects, res.data]);
      setActiveProjectId(res.data._id);
      setIsProjectModalOpen(false);
    } catch (err) { console.error("Error creating project:", err); }
  };

  const handleRenameProject = async (projectId, newName) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/projects/${projectId}`, { name: newName }, config);
      setProjects(prev => prev.map(p => p._id === projectId ? res.data : p));
    } catch (err) { console.error("Error renaming project:", err); }
  };

  const handleUpdateFromSidebar = async (updatedTask) => {
    setSelectedTask(updatedTask);
    setTasks(prevTasks => prevTasks.map(t => t._id === updatedTask._id ? updatedTask : t));
    try {
      await axios.put(`http://localhost:5000/api/tasks/${updatedTask._id}`, updatedTask, config);
    } catch (err) { console.error("Failed to save task update", err); }
  };

  const handleAIGenerate = async (prompt) => {
    if (!activeProjectId) {
      showToast("Please select or create a project first!", "error");
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/ai/generate', {
        prompt: prompt,
        projectId: activeProjectId
      }, config);
      setTasks(prev => [...res.data, ...prev]);
      showToast("Tasks generated successfully!", "success");
    } catch (err) {
      console.error("AI Generation failed:", err);
      // Specifically catch the 429 Quota error from your backend
      if (err.response && err.response.status === 429) {
        showToast("Nexus is resting (Quota reached). Please wait 60 seconds.", "error");
      } else {
        showToast("Failed to generate tasks. Please try again.", "error");
      }
    }
  };

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
        <Sidebar 
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          projects={projects}
          activeProjectId={activeProjectId}
          setActiveProjectId={setActiveProjectId}
          user={user}
          logout={logout}
          onAddProject={() => setIsProjectModalOpen(true)}
          onDeleteProject={(id) => setProjectToDelete(id)}
          onRenameProject={handleRenameProject} 
        />
      
      <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Header 
          setIsSidebarOpen={setIsSidebarOpen}
          isSidebarOpen={isSidebarOpen}
          activeProjectName={projects.find(p => p._id === activeProjectId)?.name}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          onGenerate={handleAIGenerate}
        />
        
        <StatsBar tasks={tasks} />
        
        {activeProjectId ? (
          <KanbanBoard 
            tasks={tasks} 
            onDrop={handleDrop}
            onDragStart={(e, id) => e.dataTransfer.setData("taskId", id)}
            onEditTask={(task) => { setEditingTask(task); setIsModalOpen(true); }}
            onDeleteTask={(id) => { setTaskToDelete(id); }}
            onAddTask={() => { setEditingTask(null); setIsModalOpen(true); }}
            onTaskClick={(task) => setSelectedTask(task)}
          />
        ) : (
          <div style={{ textAlign: 'center', marginTop: '100px', color: 'var(--text-muted)' }}>
            <h3>No Project Selected</h3>
            <p>Create or select a project from the sidebar to get started.</p>
          </div>
        )}
      </main>

      <TaskSidebar 
        task={selectedTask} 
        isOpen={!!selectedTask} 
        onClose={() => setSelectedTask(null)} 
        onUpdate={handleUpdateFromSidebar}
        onDelete={(id) => {
          setTaskToDelete(id); 
          setSelectedTask(null); 
        }}
      />

      {isModalOpen && (
        <TaskModal 
          editingTask={editingTask} 
          onSave={handleSaveTask}
          onClose={() => {
            setIsModalOpen(false);
            setEditingTask(null);
          }} 
        />
      )}

      {isProjectModalOpen && (
        <ProjectModal 
          onClose={() => setIsProjectModalOpen(false)} 
          onSave={handleCreateProject} 
        />
      )}

      {taskToDelete && (
        <DeleteConfirmModal 
          onConfirm={async () => {
             await axios.delete(`http://localhost:5000/api/tasks/${taskToDelete}`, config);
             setTasks(tasks.filter(t => t._id !== taskToDelete));
             setTaskToDelete(null);
          }}
          onCancel={() => setTaskToDelete(null)}
        />
      )}

      {projectToDelete && (
        <DeleteConfirmModal 
          onConfirm={async () => {
             try {
               await axios.delete(`http://localhost:5000/api/projects/${projectToDelete}`, config);
               const remainingProjects = projects.filter(p => p._id !== projectToDelete);
               setProjects(remainingProjects);
               if (activeProjectId === projectToDelete) {
                 setActiveProjectId(remainingProjects.length > 0 ? remainingProjects[0]._id : null);
               }
               setProjectToDelete(null);
             } catch (err) { console.error(err); }
          }}
          onCancel={() => setProjectToDelete(null)}
        />
      )}

      {!isChatOpen && (
        <button className="floating-chat-btn" onClick={() => setIsChatOpen(true)}>
          <Sparkles size={24} />
        </button>
      )}

      {isChatOpen && (
        <Chatbot projectContext={tasks} onClose={() => setIsChatOpen(false)} />
      )}

      {toast.show && (
        <div className={`custom-toast ${toast.type}`}>
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default Dashboard;