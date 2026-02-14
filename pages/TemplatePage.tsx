
import React from 'react';
import { ChevronLeft, LayoutGrid, Zap, Sparkles } from 'lucide-react';
import { MOCK_GAMES } from '../constants';
import { GameConfig } from '../types';

interface TemplatePageProps {
  onBack: () => void;
  onSelect: (game: GameConfig) => void;
}

const TemplatePage: React.FC<TemplatePageProps> = ({ onBack, onSelect }) => {
  return (
    <div className="fixed inset-0 bg-[#0c001c] z-50 overflow-y-auto">
      <div className="sticky top-0 z-10 px-4 py-4 bg-[#0c001c]/80 backdrop-blur-md flex items-center gap-3 border-b border-white/5">
        <button onClick={onBack} className="p-2 text-gray-400">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">选择玩法模板</h1>
      </div>

      <div className="p-6 space-y-8 max-w-lg mx-auto">
        <div className="glass-panel p-6 rounded-[2rem] bg-gradient-to-br from-purple-600/10 to-transparent border-purple-500/20">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-purple-400" size={20} />
            <h2 className="text-lg font-bold text-white">AI 智能推荐</h2>
          </div>
          <p className="text-xs text-gray-400">基于当前语音房流行趋势，为您推荐最适合的模板</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {MOCK_GAMES.map(game => (
            <div 
              key={game.id}
              onClick={() => onSelect(game)}
              className="group relative rounded-3xl overflow-hidden glass-panel border-white/10 hover:border-purple-500/50 transition-all cursor-pointer"
            >
              <div className="aspect-video w-full relative">
                <img src={game.protein.visuals.background} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={game.protein.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-purple-400">
                  {game.dna.coreMechanism}
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">{game.protein.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <LayoutGrid size={12} />
                    <span>{game.stats.remixCount} 次二创</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {game.protein.description}
                </p>
                <div className="pt-3 flex gap-2">
                  <span className="px-2 py-1 bg-white/5 rounded-md text-[9px] text-gray-500 border border-white/5">竞技 PK</span>
                  <span className="px-2 py-1 bg-white/5 rounded-md text-[9px] text-gray-500 border border-white/5">麦位互动</span>
                  <span className="px-2 py-1 bg-white/5 rounded-md text-[9px] text-gray-500 border border-white/5">实时结算</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplatePage;
