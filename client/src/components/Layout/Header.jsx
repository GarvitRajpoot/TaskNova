import React, { useState } from 'react';
import { Menu, Sparkles, Moon, Sun } from 'lucide-react';
import './Header.css';

export default function Header({ 
  setIsSidebarOpen, 
  isSidebarOpen, 
  activeProjectName, 
  isDarkMode, 
  setIsDarkMode,
  onGenerate // <-- NEW PROP
}) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    await onGenerate(prompt); // Calls the function in Dashboard
    setPrompt(''); // Clear the input
    setIsGenerating(false);
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <button className="menu-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          <Menu size={24} color="var(--text-main)" />
        </button>
        <div className="brand">
          <div className="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h2 className="brand-name">TaskNova</h2>
        </div>
        <div className="vertical-divider"></div>
        <div className="breadcrumbs">
          <span className="workspace-name">Workspace</span>
          <span className="separator">/</span>
          <span className="current-board">{activeProjectName || 'Select a Project'}</span>
        </div>
      </div>

      <div className="header-right">
        {/* NEW AI GENERATOR BAR */}
        <div className="ai-planner-bar">
          <Sparkles size={16} className="ai-sparkle-icon" />
          <input 
            type="text" 
            placeholder="Ask AI to plan a project..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            disabled={isGenerating}
          />
          <button 
            className="generate-btn" 
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
          >
            {isGenerating ? 'Planning...' : 'Generate'}
          </button>
        </div>

        <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
          {isDarkMode ? <Sun size={20} color="#facc15" /> : <Moon size={20} color="#64748b" />}
        </button>
      </div>
    </header>
  );
}