
import React from 'react';
import { Home, PlusSquare, User } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-6 pt-2 bg-gradient-to-t from-black/80 to-transparent">
      <div className="glass-panel flex justify-around items-center py-4 rounded-3xl shadow-2xl border-t border-white/10">
        <button 
          onClick={() => onTabChange(AppTab.HOME)}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.HOME ? 'text-purple-400 scale-110' : 'text-gray-400'}`}
        >
          <Home size={24} />
          <span className="text-[10px] font-medium">首页</span>
        </button>
        <button 
          onClick={() => onTabChange(AppTab.GENERATE)}
          className="relative -top-6 bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-full shadow-lg shadow-purple-500/30 ring-4 ring-[#0c001c] transition-transform active:scale-90"
        >
          <PlusSquare size={28} className="text-white" />
        </button>
        <button 
          onClick={() => onTabChange(AppTab.PROFILE)}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.PROFILE ? 'text-purple-400 scale-110' : 'text-gray-400'}`}
        >
          <User size={24} />
          <span className="text-[10px] font-medium">我的</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;
