import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import { Message as MessageType, User } from '../types';
import Header from './Header';
import Message from './Message';
import ChatInput from './ChatInput';
import InviteLink from './InviteLink';

interface ChatScreenProps {
  roomId: string;
  currentUser: User;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ roomId, currentUser }) => {
  const { messages, sendMessage } = useChat(roomId, currentUser);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showBanner, setShowBanner] = useState(true);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white font-sans">
      <Header />
      <InviteLink roomId={roomId} />
      
      {showBanner && (
        <div className="bg-amber-500/20 border border-amber-500 text-amber-300 px-4 py-3 relative container mx-auto mt-4 rounded-lg shadow-lg" role="alert">
          <div className="flex items-center">
            <div className="py-1">
                <svg className="fill-current h-6 w-6 text-amber-500 mr-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zM9 5v6h2V5H9zm0 8v2h2v-2H9z"/></svg>
            </div>
            <div>
                <p className="font-bold">Demo Mode Active</p>
                <p className="text-sm">Messages are stored locally and are not shared with other users. A real-time database is required for multi-user chat.</p>
            </div>
          </div>
          <button 
            onClick={() => setShowBanner(false)} 
            className="absolute top-0 bottom-0 right-0 px-4 py-3"
            aria-label="Close"
          >
            <svg className="fill-current h-6 w-6 text-amber-400 hover:text-amber-200" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/></svg>
          </button>
        </div>
      )}

      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} isCurrentUser={msg.user.id === currentUser.id} />
        ))}
        <div ref={messagesEndRef} />
      </main>
      <ChatInput onSendMessage={sendMessage} />
    </div>
  );
};

export default ChatScreen;
