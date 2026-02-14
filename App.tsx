
import React, { useState } from 'react';
import { AppTab, GameConfig } from './types';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import GeneratorPage from './pages/GeneratorPage';
import EditorPage from './pages/EditorPage';
import ProfilePage from './pages/ProfilePage';
import GameDetailsPage from './pages/GameDetailsPage';
import TemplatePage from './pages/TemplatePage';
import PublishSuccessPage from './pages/PublishSuccessPage';
import AiChatPage from './pages/AiChatPage';
import { MOCK_GAMES } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [selectedGame, setSelectedGame] = useState<GameConfig | null>(null);
  const [editingGame, setEditingGame] = useState<GameConfig | null>(null);
  const [initialAiPrompt, setInitialAiPrompt] = useState('');

  const handleStartNewFlow = () => {
    setActiveTab(AppTab.AI_CHAT);
    setInitialAiPrompt('');
  };

  const handleConfirmAiGen = (config: GameConfig) => {
    setEditingGame(config);
    setActiveTab(AppTab.EDITOR);
  };

  const handleRemixFlow = (template: GameConfig) => {
    // Lead to AI chat for template remixing/潤色 as requested
    setInitialAiPrompt(`基于“${template.protein.name}”模板进行二创。我想在它的基础上做一些修改：`);
    setActiveTab(AppTab.AI_CHAT);
  };

  const handlePublish = (config: GameConfig) => {
    setEditingGame(config);
    setActiveTab(AppTab.PUBLISH_SUCCESS);
  };

  const handleSelectGame = (game: GameConfig) => {
    setSelectedGame(game);
    setActiveTab(AppTab.DETAILS);
  };

  return (
    <div className="relative min-h-screen bg-[#0c001c] text-white">
      <div className="h-screen overflow-hidden">
        {activeTab === AppTab.HOME && <HomePage onSelectGame={handleSelectGame} />}
        {activeTab === AppTab.DETAILS && selectedGame && (
          <GameDetailsPage 
            game={selectedGame} 
            onBack={() => setActiveTab(AppTab.HOME)} 
            onRemix={handleRemixFlow}
          />
        )}
        {activeTab === AppTab.GENERATE && (
          <GeneratorPage 
            onStartNew={handleStartNewFlow} 
            onRemixTemplate={() => setActiveTab(AppTab.TEMPLATES)} 
          />
        )}
        {activeTab === AppTab.TEMPLATES && (
          <TemplatePage 
            onBack={() => setActiveTab(AppTab.GENERATE)} 
            onSelect={handleRemixFlow}
          />
        )}
        {activeTab === AppTab.AI_CHAT && (
          <AiChatPage 
            initialPrompt={initialAiPrompt} 
            onConfirm={handleConfirmAiGen}
            onBack={() => setActiveTab(AppTab.GENERATE)}
          />
        )}
        {activeTab === AppTab.EDITOR && editingGame && (
          <EditorPage 
            initialConfig={editingGame} 
            onBack={() => setActiveTab(AppTab.GENERATE)} 
            onPublish={handlePublish}
          />
        )}
        {activeTab === AppTab.PUBLISH_SUCCESS && editingGame && (
          <PublishSuccessPage 
            config={editingGame} 
            onFinish={() => setActiveTab(AppTab.HOME)} 
          />
        )}
        {activeTab === AppTab.PROFILE && <ProfilePage />}
      </div>

      {!([AppTab.EDITOR, AppTab.DETAILS, AppTab.TEMPLATES, AppTab.PUBLISH_SUCCESS, AppTab.AI_CHAT].includes(activeTab)) && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
};

export default App;
