import React, { useState, useEffect } from 'react';
import { Deity, Language } from '../types';
import Markdown from 'react-markdown';
import { Sunrise, CalendarHeart, Loader2 } from 'lucide-react';
import { TRANSLATIONS } from '../translations';

interface Props {
  deity: Deity;
  language: Language;
}

export function DailyPrayer({ deity, language }: Props) {
  const [prayer, setPrayer] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    async function fetchPrayer() {
      setLoading(true);
      try {
        const response = await fetch('/api/prayer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ deity, language })
        });
        const data = await response.json();
        setPrayer(data.result);
      } catch (err) {
        console.error(err);
        setPrayer("Failed to load today's prayer. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    fetchPrayer();
  }, [deity, language]);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden text-left">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sunrise size={120} />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
             <div className="flex items-center space-x-2 text-orange-600 mb-2 sm:mb-0">
               <CalendarHeart size={20} />
               <h2 className="text-xl font-medium">{t.daily_blessing}</h2>
             </div>
          </div>
          <h3 className="text-2xl font-serif text-gray-800">{t.for_the_grace_of} {deity}</h3>
          
          <div className="pt-4 mt-4 border-t border-orange-200/50 min-h-[150px]">
            {loading ? (
              <div className="flex items-center space-x-2 text-orange-400">
                <Loader2 className="animate-spin" size={20} />
                <span>{t.seeking_blessing}</span>
              </div>
            ) : (
              <div className="markdown-body prose prose-orange text-gray-700 leading-relaxed max-w-none">
                <Markdown>{prayer}</Markdown>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Premium Up-sell block */}
      <div className="bg-gradient-to-r from-orange-400 to-amber-500 rounded-xl p-6 text-white shadow-md text-left">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-bold">{t.premium_auspicious}</h4>
            <p className="text-orange-50 text-sm mt-1">{t.premium_desc}</p>
          </div>
          <button className="px-5 py-2 bg-white text-orange-600 font-semibold rounded-full shadow-sm hover:bg-orange-50 transition-colors shrink-0">
            {t.premium_btn}
          </button>
        </div>
      </div>
    </div>
  );
}
