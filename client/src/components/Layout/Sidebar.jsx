import React, { useState } from 'react';
import { LayoutDashboard, Plus, Trash2, Edit2, LogOut } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ 
  projects, 
  activeProjectId, 
  setActiveProjectId, 
  isSidebarOpen, 
  user, 
  logout,
  onAddProject,
  onDeleteProject,
  onRenameProject 
}) {
  const [renamingId, setRenamingId] = useState(null);
  const [tempName, setTempName] = useState('');

  const handleStartRename = (proj) => {
    setRenamingId(proj._id);
    setTempName(proj.name);
  };

  const handleConfirmRename = (id) => {
    const originalProject = projects.find(p => p._id === id);
    // Only trigger update if name actually changed and isn't empty
    if (tempName.trim() && tempName !== originalProject.name) {
      onRenameProject(id, tempName.trim());
    }
    setRenamingId(null);
  };

  return (
    <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-container">
        <nav className="sidebar-nav">
          <div className="nav-section-label">Main</div>
          <button className="nav-item active">
            <LayoutDashboard size={20} /> 
            <span>Dashboard</span>
          </button>
          
          <div className="nav-section-label">
            <span>Projects</span>
            <button className="add-project-inline" onClick={onAddProject} title="Create New Project">
              <Plus size={16} />
            </button>
          </div>
          
          <div className="project-list">
            {projects && projects.length > 0 ? (
              projects.map(proj => (
                <div 
                  key={proj._id} 
                  className={`nav-item ${activeProjectId === proj._id ? 'active-project' : ''}`}
                  onClick={() => renamingId !== proj._id && setActiveProjectId(proj._id)}
                >
                  <div className="project-dot" style={{ backgroundColor: proj.color || '#6366f1' }}></div>
                  
                  {renamingId === proj._id ? (
                    <div className="inline-rename-wrapper">
                      <input 
                        className="inline-rename-input"
                        value={tempName}
                        onChange={(e) => setTempName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleConfirmRename(proj._id);
                          }
                          if (e.key === 'Escape') {
                            setRenamingId(null);
                          }
                        }}
                        autoFocus
                        onBlur={() => handleConfirmRename(proj._id)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ) : (
                    <>
                      <span className="project-name">{proj.name}</span>
                      <div className="project-actions">
                        <button 
                          className="edit-project-btn" 
                          onClick={(e) => { e.stopPropagation(); handleStartRename(proj); }}
                          type="button"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                          className="delete-project-btn" 
                          onClick={(e) => { e.stopPropagation(); onDeleteProject(proj._id); }}
                          type="button"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            ) : (
              <div className="no-projects-text" style={{padding: '0 16px', color: 'var(--text-muted)', fontSize: '0.9rem'}}>
                No projects found
              </div>
            )}
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">{user?.name ? user.name.charAt(0).toUpperCase() : 'U'}</div>
            <div className="user-info">
              <span className="user-name">{user?.name || 'User'}</span>
              <span className="user-role">Workspace Admin</span>
            </div>
          </div>
          <button className="logout-btn-icon" onClick={logout} title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </aside>
  );
}