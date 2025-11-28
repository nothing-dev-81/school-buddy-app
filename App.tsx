
import React, { useState } from 'react';
import { WellbeingMonitor } from './components/WellbeingMonitor';
import { Dashboard } from './components/Dashboard';
import { Planner } from './components/Planner';
import { AIChat } from './components/AIChat';
import { LayoutDashboard, CalendarDays, MessageSquareText, Settings } from 'lucide-react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { SettingsModal } from './components/SettingsModal';
import { AppFont } from './types';

function AppContent() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'planner' | 'chat'>('dashboard');
  const [showSettings, setShowSettings] = useState(false);
  const { t } = useLanguage();
  const { themeColor, appFont } = useTheme();

  // Map font enum to CSS font-family values
  const fontStyle = {
    fontFamily: appFont === AppFont.Inter ? "'Inter', sans-serif" : 
                appFont === AppFont.RobotoSlab ? "'Roboto Slab', serif" : 
                "'Comic Neue', cursive"
  };

  return (
    <WellbeingMonitor>
      <div style={fontStyle} className="flex h-screen bg-slate-50 text-slate-900 transition-colors duration-300">
        
        {/* Sidebar Navigation */}
        <nav className="w-20 lg:w-64 bg-white border-r border-slate-200 flex flex-col flex-shrink-0 transition-all duration-300">
          <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-100">
            <div className={`w-10 h-10 bg-${themeColor}-600 rounded-xl flex items-center justify-center shadow-${themeColor}-200 shadow-lg`}>
              <span className="text-white font-bold text-xl">SB</span>
            </div>
            <span className="ml-3 font-bold text-xl text-slate-800 hidden lg:block">School Buddy</span>
          </div>

          <div className="p-4 space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 lg:px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === 'dashboard' 
                  ? `bg-${themeColor}-50 text-${themeColor}-600 font-semibold` 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard size={22} className={activeTab === 'dashboard' ? `text-${themeColor}-600` : "text-slate-400 group-hover:text-slate-600"} />
              <span className="hidden lg:block">{t('nav.dashboard')}</span>
            </button>

            <button
              onClick={() => setActiveTab('planner')}
              className={`w-full flex items-center gap-3 px-3 lg:px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === 'planner' 
                  ? `bg-${themeColor}-50 text-${themeColor}-600 font-semibold` 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <CalendarDays size={22} className={activeTab === 'planner' ? `text-${themeColor}-600` : "text-slate-400 group-hover:text-slate-600"} />
              <span className="hidden lg:block">{t('nav.planner')}</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center gap-3 px-3 lg:px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === 'chat' 
                  ? `bg-${themeColor}-50 text-${themeColor}-600 font-semibold` 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <MessageSquareText size={22} className={activeTab === 'chat' ? `text-${themeColor}-600` : "text-slate-400 group-hover:text-slate-600"} />
              <span className="hidden lg:block">{t('nav.chat')}</span>
            </button>
            
            <button
              onClick={() => setShowSettings(true)}
              className={`w-full flex items-center gap-3 px-3 lg:px-4 py-3 rounded-xl transition-all duration-200 group text-slate-500 hover:bg-slate-50 hover:text-slate-900`}
            >
              <Settings size={22} className="text-slate-400 group-hover:text-slate-600" />
              <span className="hidden lg:block">{t('nav.settings')}</span>
            </button>
          </div>

          <div className="mt-auto p-6 hidden lg:block">
            <div className="bg-slate-100 rounded-xl p-4">
              <h4 className="font-semibold text-slate-800 text-sm mb-1">{t('nav.needHelp')}</h4>
              <p className="text-xs text-slate-500 mb-3">{t('nav.askAI')}</p>
              <button onClick={() => setActiveTab('chat')} className={`text-xs font-bold text-${themeColor}-600 hover:text-${themeColor}-700`}>{t('nav.goToChat')} &rarr;</button>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 h-full overflow-hidden relative flex flex-col">
          <header className="h-20 border-b border-slate-200 bg-white/50 backdrop-blur-sm flex items-center px-4 md:px-8 justify-between flex-shrink-0 z-10">
            <h1 className="text-xl md:text-2xl font-bold text-slate-800 capitalize truncate max-w-[50%]">
              {activeTab === 'chat' ? t('nav.chat') : (activeTab === 'planner' ? t('nav.planner') : t('nav.dashboard'))}
            </h1>
            <div className="flex items-center gap-4">
               <div className="text-right hidden sm:block">
                 <p className="text-sm font-bold text-slate-700">{t('header.studentAccount')}</p>
                 <p className="text-xs text-slate-500">Grade 10</p>
               </div>
               <div className={`w-10 h-10 rounded-full bg-${themeColor}-100 border-2 border-white shadow-sm flex items-center justify-center text-${themeColor}-700 font-bold`}>
                 S
               </div>
            </div>
          </header>

          <div className="flex-1 overflow-hidden p-6 relative">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'planner' && <Planner />}
            {activeTab === 'chat' && <AIChat />}
          </div>
        </main>
        
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      </div>
    </WellbeingMonitor>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
