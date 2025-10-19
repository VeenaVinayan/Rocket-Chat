import React from 'react';
import './TaskBar.css';

import { Pin, Search } from 'lucide-react'; // import the icons

const handleSearchClick = () =>{

}
const ChatTaskbar = ({ onPinnedClick }) => {
  return (
    <div className="chat-taskbar">
      <button className="taskbar-btn" onClick={onPinnedClick}>
        <Pin size={18} /> 
      </button>
      <button className="taskbar-btn" onClick={handleSearchClick}>
        <Search size={18} /> 
      </button>
    </div>
  );
};

export default ChatTaskbar;
