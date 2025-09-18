import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 p-4 shadow-md">
      <div className="container mx-auto">
        <h1 className="text-2xl font-bold text-center text-sky-400">
          <a href="#/">Gemini ChatLink</a>
        </h1>
      </div>
    </header>
  );
};

export default Header;