import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { BookOpen, Search, Loader2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

const COMMON_PUJAS = [
  "Ganesh Puja at home",
  "Daily Shiva Linga Puja",
  "Satyanarayan Katha",
  "Diwali Lakshmi Puja",
  "Navratri Ghatasthapana"
];

const COMMON_PUJAS_HI = [
  "घर पर गणेश पूजा",
  "दैनिक शिवलिंग पूजा",
  "सत्यनारायण कथा",
  "दिवाली लक्ष्मी पूजा",
  "नवरात्रि घटस्थापना"
];

const COMMON_PUJAS_GU = [
  "ઘરે ગણેશ પૂજા",
  "દૈનિક શિવલિંગ પૂજા",
  "સત્યનારાયણ કથા",
  "દિવાળી લક્ષ્મી પૂજા",
  "નવરાત્રી ઘટસ્થાપના"
];

interface Props {
  language: Language;
}

export function RitualGuide({ language }: Props) {
  const [query, setQuery] = useState('');
  const [guide, setGuide] = useState('');
  const [loading, setLoading] = useState(false);

  const t = TRANSLATIONS[language];
  const suggestions = language === 'Hindi' ? COMMON_PUJAS_HI : (language === 'Gujarati' ? COMMON_PUJAS_GU : COMMON_PUJAS);

  const fetchGuide = async (pujaName: string) => {
    if (!pujaName.trim()) return;
    setLoading(true);
    setQuery(pujaName); // To reflect button clicks in input
    try {
      const response = await fetch('/api/ritual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pujaName, language })
      });
      const data = await response.json();
      setGuide(data.result);
    } catch (err) {
      console.error(err);
      setGuide('Failed to fetch the guide. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchGuide(query);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif text-gray-800">{t.rituals_title}</h2>
        <p className="text-gray-600 max-w-lg mx-auto">{t.rituals_desc}</p>
      </div>

      <form onSubmit={handleSubmit} className="relative max-w-xl mx-auto">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.rituals_placeholder}
          className="w-full pl-12 pr-4 py-4 rounded-full border border-orange-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all shadow-sm"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
        <button 
          type="submit"
          disabled={loading || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white p-2.5 rounded-full transition-colors disabled:opacity-50"
        >
          <BookOpen size={18} />
        </button>
      </form>

      <div className="flex flex-wrap justify-center gap-2">
        {suggestions.map(puja => (
          <button 
            key={puja}
            onClick={() => fetchGuide(puja)}
            className="px-4 py-1.5 bg-orange-50 text-orange-700 rounded-full text-sm font-medium border border-orange-100 hover:bg-orange-100 transition-colors"
          >
            {puja}
          </button>
        ))}
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12 text-orange-500 space-y-4">
          <Loader2 className="animate-spin" size={32} />
          <p>{t.preparing_guide}</p>
        </div>
      )}

      {!loading && guide && (
        <div className="bg-white border text-left border-gray-100 shadow-sm rounded-2xl p-6 sm:p-10 relative">
          <div className="prose prose-orange max-w-none text-gray-800 mt-4">
            <Markdown>{guide}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
}
