import React , { useEffect } from 'react';
import './PinnedMessages.css';
import { X } from 'lucide-react';
import { usePinnedMessages } from '../contexts/PinMessageContext';

const PinnedMessagesPopup = ({ isOpen, onClose }) => {
  const { pinnedMessages, removePinnedMessage } = usePinnedMessages();

  if (!isOpen) return null;
 
  return (
    <div className="pinned-popup">
      <div className="pinned-header">
        <h4>Pinned Messages</h4>
        <button className="close-btn" onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      <div className="pinned-list">
        {pinnedMessages.length === 0 && (
          <p className="no-pins">No pinned messages</p>
        )}
        {pinnedMessages.map((msg) => (
          <div key={msg._id} className="pinned-item">
            <p>{msg.msg}</p>
            <button
              className="unpin-btn"
              onClick={() => removePinnedMessage(msg._id)}
            >
              Unpin
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PinnedMessagesPopup;
