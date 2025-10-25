import React from 'react';
import { Logo } from './Logo';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/80 backdrop-blur-sm border-b border-slate-700 p-4 print:hidden sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-4">
        <Logo className="h-10 w-10 text-indigo-500" />
        <div>
          <h1 className="text-xl font-bold text-gray-100">Zanvexis</h1>
          <p className="text-sm text-gray-400">Gerador de Recibo Instantâneo</p>
        </div>
      </div>
    </header>
  );
};

export default Header;