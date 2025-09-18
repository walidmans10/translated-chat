import { Message, User } from '../types';

// This is a mock database service that uses localStorage to simulate a real-time database like Firestore.
// It is designed to be easily replaceable with a real cloud database implementation.

const getStorageKey = (roomId: string) => `chat-room-${roomId}`;

// Store listeners in memory to be able to notify them.
const listeners: { [roomId: string]: ((messages: Message[]) => void)[] } = {};

// Function to notify all listeners for a given room.
const notifyListeners = (roomId: string) => {
  const key = getStorageKey(roomId);
  try {
    const messages: Message[] = JSON.parse(localStorage.getItem(key) || '[]');
    if (listeners[roomId]) {
      // Create a copy of the listeners array before iterating to avoid issues if it's modified during the loop.
      [...listeners[roomId]].forEach(callback => callback(messages));
    }
  } catch (error) {
    console.error("Error parsing messages or notifying listeners:", error);
  }
};

// Listen to storage events to sync across tabs.
window.addEventListener('storage', (event) => {
    if (event.key?.startsWith('chat-room-')) {
        const roomId = event.key.replace('chat-room-', '');
        if (listeners[roomId]) {
            notifyListeners(roomId);
        }
    }
});


export const addMessage = (roomId: string, messageData: { text: string; user: User }): void => {
  const key = getStorageKey(roomId);
  try {
    const existingMessages: Message[] = JSON.parse(localStorage.getItem(key) || '[]');
    const newMessage: Message = {
      ...messageData,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    const updatedMessages = [...existingMessages, newMessage];
    localStorage.setItem(key, JSON.stringify(updatedMessages));
    // After updating storage, notify listeners for this room.
    notifyListeners(roomId);
  } catch (error) {
    console.error("Failed to save message to local storage:", error);
  }
};

export const onMessagesSnapshot = (roomId: string, callback: (messages: Message[]) => void): (() => void) => {
  // Add the callback to our list of listeners for this room.
  if (!listeners[roomId]) {
    listeners[roomId] = [];
  }
  listeners[roomId].push(callback);

  // Immediately provide the current data.
  notifyListeners(roomId);

  // Return an unsubscribe function.
  return () => {
    if (listeners[roomId]) {
      listeners[roomId] = listeners[roomId].filter(l => l !== callback);
      if (listeners[roomId].length === 0) {
        delete listeners[roomId];
      }
    }
  };
};
