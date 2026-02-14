
import React, { useState } from 'react';
import { Search, Flame, TrendingUp, Trophy, ChevronRight } from 'lucide-react';
import { MOCK_GAMES, CATEGORIES } from '../constants';
import { GameConfig } from '../types';

interface HomePageProps {
  onSelectGame: (game: GameConfig) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onSelectGame }) => {
  const [activeCategory, setActiveCategory] = useState('全部');

  return (
    <div className="pb-32 pt-6 px-4 space-y-8 max-w-lg mx-auto overflow-y-auto h-full">
      {/* Header & Search */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">造梦小玩法</h1>
        <div className="glass-panel flex items-center px-4 py-3 rounded-2xl gap-3">
          < Search size={20} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="搜索玩法或创作者..." 
            className="bg-transparent border-none outline-none flex-1 text-sm text-white placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === cat 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
                : 'bg-white/5 text-gray-400 border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Recommendations */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame size={18} className="text-orange-500" />
            <h2 className="text-lg font-semibold">热门推荐</h2>
          </div>
          <button className="text-xs text-purple-400 flex items-center">
            查看更多 <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {MOCK_GAMES.map(game => (
            <div 
              key={game.id}
              onClick={() => onSelectGame(game)}
              className="group relative rounded-3xl overflow-hidden glass-panel border-white/10 hover:border-purple-500/50 transition-all cursor-pointer"
            >
              <img src={game.protein.visuals.background} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" alt={game.protein.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
                <h3 className="text-sm font-bold truncate">{game.protein.name}</h3>
                <div className="flex items-center justify-between text-[10px] text-gray-400">
                  <span className="flex items-center gap-1">👤 {game.creatorName}</span>
                  <span className="flex items-center gap-1">🔥 {(game.stats.playCount / 1000).toFixed(1)}k</span>
                </div>
                <div className="pt-2">
                  <span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-[9px] border border-purple-500/30">
                    Remix {game.stats.remixCount}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Templates (DNA focus) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} className="text-blue-400" />
          <h2 className="text-lg font-semibold">玩法模板</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {['回合对战', '速跑答题', '礼物PK', '抽奖大逃杀'].map((template, idx) => (
            <div key={idx} className="flex-shrink-0 w-32 glass-panel rounded-2xl p-4 flex flex-col items-center gap-3 border-white/5 bg-gradient-to-b from-white/5 to-white/[0.02]">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                <Trophy size={20} />
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-gray-200">{template}</p>
                <p className="text-[10px] text-gray-500 mt-1">2.4k+ 使用</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Creator Leaderboard */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Trophy size={18} className="text-yellow-500" />
          <h2 className="text-lg font-semibold">大咖作者</h2>
        </div>
        <div className="glass-panel rounded-3xl p-4 divide-y divide-white/5">
          {MOCK_GAMES.slice(0, 3).map((game, i) => (
            <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <span className={`text-sm font-bold w-4 ${i === 0 ? 'text-yellow-500' : 'text-gray-500'}`}>{i + 1}</span>
              <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${game.creatorName}`} alt="avatar" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{game.creatorName}</p>
                <p className="text-[10px] text-gray-500">影响力 2340 · {game.stats.playCount} 游玩</p>
              </div>
              <button className="text-xs px-3 py-1.5 rounded-full border border-purple-500/50 text-purple-400 hover:bg-purple-500/10 transition-colors">
                关注
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;