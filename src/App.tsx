/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DailyPrayer } from './components/DailyPrayer';
import { RitualGuide } from './components/RitualGuide';
import { MantraExplainer } from './components/MantraExplainer';
import { ChatInterface } from './components/ChatInterface';
import { Deity, Language } from './types';
import { Sparkles, Calendar, BookOpen, MessageCircleHeart, Flame, Globe } from 'lucide-react';
import { TRANSLATIONS } from './translations';

type Tab = 'daily' | 'rituals' | 'mantras' | 'chat';

const DEITIES: Deity[] = ['Ganesha', 'Shiva', 'Krishna', 'Hanuman', 'Sai Baba', 'Durga', 'Ram', 'Saraswati', 'Lakshmi'];
const LANGUAGES: Language[] = ['English', 'Hindi', 'Gujarati'];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('daily');
  const [deity, setDeity] = useState<Deity>('Ganesha');
  const [language, setLanguage] = useState<Language>('English');
  
  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 flex flex-col">
      {/* Top Banner / Nav */}
      <header className="bg-white border-b border-orange-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-orange-600">
            <Flame size={28} className="fill-orange-500 text-orange-500" />
            <h1 className="text-2xl font-serif font-semibold tracking-tight">{t.title}</h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-stone-500 uppercase tracking-wide">{t.language}</span>
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-orange-50 border border-orange-100 text-orange-800 text-sm rounded-full px-4 py-1.5 focus:ring-2 focus:ring-orange-200 focus:border-orange-500 outline-none cursor-pointer font-medium appearance-none select-custom"
            >
              {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <span className="text-sm font-medium text-stone-500 uppercase tracking-wide ml-2">{t.deity}</span>
            <select 
              value={deity}
              onChange={(e) => setDeity(e.target.value as Deity)}
              className="bg-orange-50 border border-orange-100 text-orange-800 text-sm rounded-full px-4 py-1.5 focus:ring-2 focus:ring-orange-200 focus:border-orange-500 outline-none cursor-pointer font-medium appearance-none select-custom"
            >
              {DEITIES.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center">
        
        {/* Navigation Tabs */}
        <nav className="flex overflow-x-auto pb-4 sm:pb-0 mb-8 sm:mb-12 w-full justify-start sm:justify-center">
          <div className="flex space-x-2 sm:space-x-4 bg-white p-1.5 rounded-full border border-orange-100 shadow-sm shrink-0">
            <TabButton 
              active={activeTab === 'daily'} 
              onClick={() => setActiveTab('daily')} 
              icon={<Calendar size={18} />} 
              label={t.daily_darshan} 
            />
            <TabButton 
              active={activeTab === 'rituals'} 
              onClick={() => setActiveTab('rituals')} 
              icon={<BookOpen size={18} />} 
              label={t.puja_guides} 
            />
            <TabButton 
              active={activeTab === 'mantras'} 
              onClick={() => setActiveTab('mantras')} 
              icon={<Sparkles size={18} />} 
              label={t.mantras} 
            />
            <TabButton 
              active={activeTab === 'chat'} 
              onClick={() => setActiveTab('chat')} 
              icon={<MessageCircleHeart size={18} />} 
              label={t.chat} 
            />
          </div>
        </nav>

        {/* Tab Switcher */}
        <div className="w-full text-center">
          {activeTab === 'daily' && <DailyPrayer deity={deity} language={language} />}
          {activeTab === 'rituals' && <RitualGuide language={language} />}
          {activeTab === 'mantras' && <MantraExplainer language={language} />}
          {activeTab === 'chat' && <ChatInterface deity={deity} language={language} />}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="py-6 text-center text-sm text-stone-400 font-medium">
        {t.footer}
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-sm font-medium transition-all ${
        active 
          ? 'bg-orange-500 text-white shadow-md' 
          : 'text-stone-600 hover:bg-orange-50 hover:text-orange-600'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
