
import React, { useState } from 'react';
import { translateText } from '../services/geminiService';
import LanguageSelector from './LanguageSelector';
import Spinner from './Spinner';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage }) => {
  const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState('es');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setIsTranslating(true);
    setError(null);
    try {
      const translated = await translateText(text, targetLang);
      setText(translated);
    } catch (err: any) {
      setError(err.message || 'Translation failed.');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    onSendMessage(text);
    setText('');
    setError(null);
  };

  return (
    <footer className="bg-slate-800 p-4 border-t border-slate-700">
      {error && <p className="text-red-400 text-sm text-center mb-2">{error}</p>}
      <form onSubmit={handleSend} className="container mx-auto flex items-center gap-2 md:gap-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow bg-slate-700 border border-slate-600 rounded-lg py-2 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <LanguageSelector selectedLanguage={targetLang} onChange={setTargetLang} />
        <button
          type="button"
          onClick={handleTranslate}
          disabled={isTranslating || !text.trim()}
          className="flex items-center justify-center bg-indigo-500 hover:bg-indigo-600 text-white font-bold p-2 rounded-full transition duration-300 disabled:bg-indigo-400 disabled:cursor-not-allowed"
          title="Translate message"
        >
          {isTranslating ? <Spinner/> : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m4 13-4-4M19 17v-2a4 4 0 00-4-4H9m7 0l-4 4m4-4l4 4m-6-12v2m-2-2v2" />
            </svg>
          )}
        </button>
        <button
          type="submit"
          disabled={!text.trim()}
          className="bg-sky-500 hover:bg-sky-600 text-white font-bold p-2 rounded-full transition duration-300 disabled:bg-sky-400 disabled:cursor-not-allowed"
          title="Send message"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        </button>
      </form>
    </footer>
  );
};

export default ChatInput;
