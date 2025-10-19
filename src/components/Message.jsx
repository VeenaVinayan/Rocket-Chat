import React, { useState } from "react";
import "./Message.css";
import { pinMessage, deleteMessage } from "../services/rocketchat";
import { useAuth } from '../contexts/AuthContext';
import { usePinnedMessages } from '../contexts/PinMessageContext';
import { toast } from "react-toastify";
import { PinOff , Pin, Trash2 } from "lucide-react";

const Message = ({ message, isOwn }) => {
  const [showMenu, setShowMenu] = useState(false);
  const { authToken, userId } = useAuth();
  const { addPinnedMessage,  } = usePinnedMessages();

 const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  console.log(message);
  const onPin = async(messageId) => {
    console.log("📌 Pinned message:", messageId);
     const pinnedMessage = await pinMessage(authToken,userId,messageId);
    if(pinnedMessage){
        addPinnedMessage(pinnedMessage);
    }
  };
  const onDelete = async(roomId,msgId) =>{
    console.log("Data for Delete ::",msgId);
    const { success , data }  = await deleteMessage(authToken,userId,{roomId,msgId,asUser:false});
    if(success){
       console.log(data);
       toast.success('Message Delete successfully')
    }
  }

  return (
    <div
      className={`message-container ${isOwn ? "own" : "other"}`}
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => {
        setShowMenu(false);
     }}
    >
      <div className="message-bubble">
        <div className="message-header">
          <span className="sender-name">
            {message.u?.name || message.u?.username || "Unknown User"}
          </span>
          <span className="message-time">{formatTime(message.ts)}</span>
          { message.pinned && <PinOff size={8} />}
       
          {/* Dropdown Menu */}
          {showMenu && (
            <div className="message-menu">
              <div className="menu-item" onClick={() =>onPin(message._id)}>
                {message.pinned ? (
                  <>
                   <Pin size={12} />
                   <span>Unpin</span>
                  </> 
                ):(
                  <>
                  <PinOff size={12} />
                  <span>Pin</span>
                  </>
                )}
              </div>
              <div className="menu-item" onClick={() => onDelete(message.rid,message._id)}>
                <Trash2 size={12} />
              </div>
            </div>
          )}
        </div>

        <div className="message-content">{message.msg}</div>

        {message.attachments && message.attachments.length > 0 && (
          <div className="message-attachments">
            {message.attachments.map((attachment, index) => (
              <div key={index} className="attachment">
                {attachment.image_url && (
                  <img
                    src={attachment.image_url}
                    alt="Attachment"
                    className="attachment-image"
                  />
                )}
                {attachment.title && (
                  <div className="attachment-title">{attachment.title}</div>
                )}
                {attachment.description && (
                  <div className="attachment-description">
                    {attachment.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;
