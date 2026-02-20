
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User;
  onLogout: () => void;
  onNavigate: (view: 'dashboard' | 'new' | 'list' | 'monitor') => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate, currentView }) => {
  const isAdmin = user.role === UserRole.ADMIN;

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 no-print">
      <div className="container mx-auto px-4 max-w-6xl flex items-center justify-between h-20">
        <div className="flex items-center gap-8">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('dashboard')}
          >
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight hidden md:block uppercase text-nowrap">OS PRO</span>
          </div>

          <div className="flex items-center gap-1 md:gap-4">
            <button 
              onClick={() => onNavigate('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                currentView === 'dashboard' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Início
            </button>
            
            {/* Aba de Orçamentos/Pré-visualização oculta para alunos */}
            {isAdmin && (
              <button 
                onClick={() => onNavigate('list')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                  currentView === 'list' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Orçamentos
              </button>
            )}

            <button 
              onClick={() => onNavigate('new')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                currentView === 'new' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Novo
            </button>
            {isAdmin && (
              <button 
                onClick={() => onNavigate('monitor')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                  currentView === 'monitor' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Monitoramento
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end leading-tight">
            <span className="text-sm font-bold text-slate-800">{user.name}</span>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              {user.role === UserRole.ADMIN ? 'Instrutor' : 'Aluno'}
            </span>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
            title="Sair"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
