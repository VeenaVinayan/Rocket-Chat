import React, { createContext, useContext, useState } from 'react';

const PinnedMessagesContext = createContext();

export const usePinnedMessages = () => useContext(PinnedMessagesContext);

export const PinnedMessagesProvider = ({ children }) => {
  const [pinnedMessages, setPinnedMessages] = useState([]);
  
  // Add a pinned message
  const addPinnedMessage = (message) => {
    setPinnedMessages((prev) => {
     const exists = prev.find((m) => m._id === message._id);
      if (exists) return prev;
      return [...prev, message];
    });
  };

  // Remove a pinned message
  const removePinnedMessage = (messageId) => {
    setPinnedMessages((prev) => prev.filter((m) => m._id !== messageId));
  };

  // Clear all pinned messages (optional)
  const clearPinnedMessages = () => {
    setPinnedMessages([]);
  };

  return (
    <PinnedMessagesContext.Provider
      value={{
        pinnedMessages,
        addPinnedMessage,
        removePinnedMessage,
        clearPinnedMessages,
      }}
    >
      {children}
    </PinnedMessagesContext.Provider>
  );
};
