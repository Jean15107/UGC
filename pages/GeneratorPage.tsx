
import React from 'react';
import { Sparkles, RefreshCcw, History, ChevronRight } from 'lucide-react';
import { GameConfig } from '../types';

interface GeneratorPageProps {
  onStartNew: () => void;
  onRemixTemplate: () => void;
}

const GeneratorPage: React.FC<GeneratorPageProps> = ({ onStartNew, onRemixTemplate }) => {
  return (
    <div className="pb-32 pt-10 px-6 space-y-10 max-w-lg mx-auto h-full overflow-y-auto">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">你想怎么创建玩法？</h1>
        <p className="text-gray-400 text-sm">AI 助你将创意转化为可玩的互动体验</p>
      </div>

      <div className="grid gap-6">
        <button 
          onClick={onStartNew}
          className="relative overflow-hidden p-8 glass-panel rounded-[2rem] border-purple-500/30 text-left group hover:scale-[1.02] transition-all"
        >
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />
          <div className="relative space-y-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="text-white" size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold">从零开始新玩法</h3>
              <p className="text-gray-400 text-xs mt-1">用一句话描述你的想法，AI 生成完整架构</p>
            </div>
          </div>
        </button>

        <button 
          onClick={onRemixTemplate}
          className="relative overflow-hidden p-8 glass-panel rounded-[2rem] border-blue-500/30 text-left group hover:scale-[1.02] transition-all"
        >
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />
          <div className="relative space-y-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <RefreshCcw className="text-white" size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold">基于模板快速创建</h3>
              <p className="text-gray-400 text-xs mt-1">复用经典 DNA，聚焦视觉表现与数值调优</p>
            </div>
          </div>
        </button>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 px-2">
          <History size={18} className="text-gray-500" />
          <h2 className="text-lg font-semibold text-gray-300">最近使用的模板</h2>
        </div>
        <div className="space-y-3">
          {[
            { name: '海盗混战', type: '回合对战', color: 'text-orange-400' },
            { name: '武侠猜拳', type: '对战PK', color: 'text-red-400' }
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-4 rounded-2xl flex items-center justify-between border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                   <div className={`w-2 h-2 rounded-full ${item.color.replace('text-', 'bg-')}`} />
                </div>
                <div>
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="text-[10px] text-gray-500">{item.type} · 核心 DNA 稳定</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-600 group-hover:text-purple-400 transition-colors" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GeneratorPage;