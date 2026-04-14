import React from 'react';
import { AlertTriangle } from 'lucide-react';
import './Modals.css';

export default function DeleteConfirmModal({ onConfirm, onCancel, title = "Delete Task", message = "Are you sure you want to delete this? This action cannot be undone." }) {
  return (
    <div className="custom-modal-overlay">
      <div className="custom-confirm-modal">
        <div className="modal-icon-warning">
          <AlertTriangle size={32} color="#ef4444" />
        </div>
        
        <h3>{title}</h3>
        <p>{message}</p>
        
        <div className="modal-actions">
          <button 
            className="cancel-btn" 
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            className="danger-btn" 
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}