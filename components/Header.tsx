import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  onHomeClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onHomeClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Area */}
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={onHomeClick}
          >
            <div className="w-8 h-8 rounded-lg bg-aura-gradient flex items-center justify-center text-white shadow-md transform group-hover:scale-105 transition-transform duration-200">
              <Sparkles size={18} fill="white" />
            </div>
            <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
              Aura<span className="font-light text-gray-400">Hub</span>
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:block px-4 py-2 text-sm font-medium text-gray-500 hover:text-orange-500 transition-colors">
              Tiến độ của tôi
            </button>
            <button className="px-5 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
              Đăng nhập
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};