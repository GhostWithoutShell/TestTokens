import React from 'react';
import './ApproveDialog.css';

interface ApproveDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ApproveDialog: React.FC<ApproveDialogProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="approve-dialog-overlay">
      <div className="approve-dialog">
        <h3>Confirm Approval</h3>
        <p>Are you sure you want to approve this test plan?</p>
        <div className="dialog-buttons">
          <button onClick={onClose}>Cancel</button>
          <button onClick={onConfirm} className="confirm-button">Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default ApproveDialog;
