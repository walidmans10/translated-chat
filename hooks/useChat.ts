import { useState, useEffect } from 'react';
import { Message, User } from '../types';
import { onMessagesSnapshot, addMessage } from '../services/mockDatabase';

export const useChat = (roomId: string, currentUser: User) => {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    // Subscribe to message updates for this room.
    // The onMessagesSnapshot function will call our callback whenever data changes.
    const unsubscribe = onMessagesSnapshot(roomId, (newMessages) => {
      setMessages(newMessages);
    });

    // The returned function will be called on component unmount to clean up the subscription.
    return () => {
      unsubscribe();
    };
  }, [roomId]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    // The new message object, without id and timestamp, which the database service will add.
    const messageData = {
      text,
      user: currentUser,
    };
    
    // Call the database service to add the new message.
    addMessage(roomId, messageData);
  };

  return { messages, sendMessage };
};
