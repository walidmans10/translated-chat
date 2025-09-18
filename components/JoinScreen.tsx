import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';

const JoinScreen: React.FC = () => {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const createChat = () => {
    const newRoomId = crypto.randomUUID();
    setRoomId(newRoomId);
  };

  const getShareableLink = (id: string): string => {
    const url = new URL(window.location.href);
    url.hash = `#/chat/${id}`;
    return url.href;
  };

  const shareableLink = roomId ? getShareableLink(roomId) : '';

  const copyLink = () => {
    if (!shareableLink) return;
    navigator.clipboard.writeText(shareableLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const goToChat = () => {
    if (roomId) {
      navigate(`/chat/${roomId}`);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-800 rounded-xl shadow-2xl p-8 text-center border border-slate-700">
          {!roomId ? (
            <>
              <h2 className="text-3xl font-bold text-sky-400 mb-4">Welcome to Gemini ChatLink</h2>
              <p className="text-slate-300 mb-8">
                Create a private chat room and invite others with a simple link. Your conversations are enhanced with real-time translation.
              </p>
              <button
                onClick={createChat}
                className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300 text-lg shadow-lg transform hover:scale-105"
              >
                Create New Chat
              </button>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-sky-400 mb-4">Your Chat is Ready!</h2>
              <p className="text-slate-300 mb-6">
                Share this link with anyone you want to chat with.
              </p>
              <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 flex items-center justify-between gap-2 mb-6">
                <span className="text-sky-300 text-sm overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: 'thin' }}>
                  {shareableLink}
                </span>
                <button
                  onClick={copyLink}
                  className="flex-shrink-0 flex items-center gap-2 bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-3 rounded-md transition duration-300 text-sm"
                >
                  {copied ? (
                     <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Copied!
                     </>
                  ) : (
                     <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                     </>
                  )}
                </button>
              </div>
              <button
                onClick={goToChat}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300 text-lg shadow-lg transform hover:scale-105"
              >
                Enter Chat
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default JoinScreen;
