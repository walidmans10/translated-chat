
import React from 'react';
import { format } from 'date-fns';
import { Message as MessageType } from '../types';

interface MessageProps {
  message: MessageType;
  isCurrentUser: boolean;
}

const Message: React.FC<MessageProps> = ({ message, isCurrentUser }) => {
  const alignment = isCurrentUser ? 'justify-end' : 'justify-start';
  const bgColor = isCurrentUser ? 'bg-sky-600' : 'bg-slate-700';
  const nameColor = isCurrentUser ? 'text-right' : 'text-left';
  const userInitial = message.user.name.charAt(0).toUpperCase();

  return (
    <div className={`flex items-end gap-3 ${alignment}`}>
      {!isCurrentUser && (
        <div 
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white" 
          style={{ backgroundColor: message.user.color }}
          title={message.user.name}
        >
          {userInitial}
        </div>
      )}
      <div className="max-w-xs md:max-w-md lg:max-w-2xl">
        <div className="flex items-baseline gap-2">
            {!isCurrentUser && <p className={`text-sm text-slate-400 mb-1 ${nameColor}`}>{message.user.name}</p>}
            <p className={`text-xs text-slate-500`}>{format(message.timestamp, 'p')}</p>
        </div>
        <div className={`px-4 py-2 rounded-xl ${bgColor}`}>
          <p className="text-white break-words">{message.text}</p>
        </div>
      </div>
    </div>
  );
};

export default Message;
