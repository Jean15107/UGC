
import React from 'react';
import { 
  ChevronLeft, Star, TrendingUp, Users, 
  Wallet, Info, Palette, RefreshCcw, Play, Home 
} from 'lucide-react';
import { GameConfig } from '../types';

interface GameDetailsPageProps {
  game: GameConfig;
  onBack: () => void;
  onRemix: (game: GameConfig) => void;
}

const GameDetailsPage: React.FC<GameDetailsPageProps> = ({ game, onBack, onRemix }) => {
  return (
    <div className="fixed inset-0 bg-[#0c001c] z-50 overflow-y-auto pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 px-4 py-4 bg-[#0c001c]/80 backdrop-blur-md flex items-center justify-between border-b border-white/5">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-400">
          <ChevronLeft size={20} />
          <span className="text-sm">返回首页</span>
        </button>
      </div>

      <div className="p-6 space-y-8 max-w-lg mx-auto">
        {/* Title Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎮</span>
            <h1 className="text-3xl font-black">{game.protein.name}</h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>👤 创作者：{game.creatorName}</span>
            <span>•</span>
            <div className="flex items-center gap-1 text-yellow-500">
              <Star size={14} fill="currentColor" />
              <span className="font-bold">{game.stats.rating}分</span>
            </div>
          </div>
        </div>

        {/* Data Panel */}
        <div className="glass-panel p-6 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <TrendingUp size={14} /> 数据面板
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center space-y-1">
              <p className="text-gray-400 text-[10px] uppercase font-bold">游玩</p>
              <p className="text-xl font-black">{(game.stats.playCount / 1000).toFixed(1)}w</p>
            </div>
            <div className="text-center space-y-1 border-x border-white/5">
              <p className="text-gray-400 text-[10px] uppercase font-bold">二创</p>
              <p className="text-xl font-black">{game.stats.remixCount}</p>
            </div>
            <div className="text-center space-y-1">
              <p className="text-gray-400 text-[10px] uppercase font-bold">收入</p>
              <p className="text-xl font-black">{(game.stats.revenue / 1000).toFixed(1)}k</p>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold text-gray-400 flex items-center gap-2">
            <Info size={16} /> 玩法简介
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed glass-panel p-4 rounded-2xl border-white/5">
            {game.protein.description}
          </p>
        </section>

        {/* DNA Section */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-gray-400 flex items-center gap-2">
            <span className="text-purple-400">🧬</span> 玩法DNA（核心规则）
          </h3>
          <div className="glass-panel p-5 rounded-[2rem] border-purple-500/20 space-y-4">
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>{game.dna.coreMechanism} · {game.dna.winCondition}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>交互方式：{game.dna.interactionType}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>积分映射：{game.rna.pointName}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>商业化组件：宝藏箱、海盗空投、决斗</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Visual Theme */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold text-gray-400 flex items-center gap-2">
            <Palette size={16} /> 视觉主题
          </h3>
          <div className="flex items-center justify-between glass-panel p-4 rounded-2xl border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-800 overflow-hidden">
                <img src={game.protein.visuals.background} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-bold">当前：写实海盗</p>
                <p className="text-[10px] text-gray-500">可二创更换视觉资源</p>
              </div>
            </div>
          </div>
        </section>

        {/* Remix History */}
        {game.remixHistory && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-400 flex items-center gap-2">
                <RefreshCcw size={16} /> 二创记录
              </h3>
              <span className="text-[10px] text-purple-400">查看全部 {game.stats.remixCount} 个二创</span>
            </div>
            <div className="space-y-3">
              {game.remixHistory.map(remix => (
                <div key={remix.id} className="flex items-center justify-between p-4 glass-panel rounded-2xl border-white/5 bg-white/[0.02]">
                  <div>
                    <p className="text-sm font-bold">{remix.name}</p>
                    <p className="text-[10px] text-gray-500">二创作者：{remix.creator}</p>
                  </div>
                  <ChevronLeft size={16} className="text-gray-700 rotate-180" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/90 to-transparent flex gap-3">
        <button className="flex-1 py-4 glass-panel rounded-2xl text-sm font-bold border-white/10 flex items-center justify-center gap-2">
          <Play size={16} fill="currentColor" /> 试玩预览
        </button>
        <button className="flex-1 py-4 bg-white text-black rounded-2xl text-sm font-bold flex items-center justify-center gap-2">
          <Home size={16} /> 进入房间
        </button>
        <button 
          onClick={() => onRemix(game)}
          className="flex-[1.5] py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-sm font-bold shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2"
        >
          <RefreshCcw size={16} /> 基于此模板二创
        </button>
      </div>
    </div>
  );
};

export default GameDetailsPage;