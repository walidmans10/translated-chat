
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import JoinScreen from './components/JoinScreen';
import ChatScreen from './components/ChatScreen';
import { User } from './types';
import { LOCAL_STORAGE_USER_KEY } from './constants';
import { generateUser } from './utils/userHelper';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let storedUser = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      const newUser = generateUser();
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(newUser));
      setUser(newUser);
    }
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900 text-white">
        Loading...
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<JoinScreen />} />
        <Route path="/chat/:roomId" element={<ChatRouteWrapper user={user} />} />
      </Routes>
    </HashRouter>
  );
};

const ChatRouteWrapper: React.FC<{ user: User }> = ({ user }) => {
  const { roomId } = useParams<{ roomId: string }>();
  if (!roomId) {
    const navigate = useNavigate();
    useEffect(() => {
      navigate('/');
    }, [navigate]);
    return null;
  }
  return <ChatScreen roomId={roomId} currentUser={user} />;
};

export default App;
