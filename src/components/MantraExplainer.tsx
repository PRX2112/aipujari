import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

const COMMON_MANTRAS = [
  "Om Namah Shivaya",
  "Maha Mrityunjaya Mantra",
  "Gayatri Mantra",
  "Hare Krishna Maha Mantra",
  "Om Gam Ganapataye Namaha"
];

const COMMON_MANTRAS_HI = [
  "ॐ नमः शिवाय",
  "महामृत्युंजय मंत्र",
  "गायत्री मंत्र",
  "हरे कृष्ण महामंत्र",
  "ॐ गं गणपतये नमः"
];

const COMMON_MANTRAS_GU = [
  "ૐ નમઃ શિવાય",
  "મહામૃત્યુંજય મંત્ર",
  "ગાયત્રી મંત્ર",
  "હરે કૃષ્ણ મહામંત્ર",
  "ૐ ગં ગણપતયે નમઃ"
];

interface Props {
  language: Language;
}

export function MantraExplainer({ language }: Props) {
  const [query, setQuery] = useState('');
  const [output, setOutput] = useState('');
  const [loadingText, setLoadingText] = useState(false);

  const t = TRANSLATIONS[language];
  const suggestions = language === 'Hindi' ? COMMON_MANTRAS_HI : (language === 'Gujarati' ? COMMON_MANTRAS_GU : COMMON_MANTRAS);

  const fetchExplanation = async (mantra: string) => {
    if (!mantra.trim()) return;
    setLoadingText(true);
    setQuery(mantra);
    try {
      const response = await fetch('/api/mantra', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mantra, language })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setOutput(data.result);
    } catch (err: any) {
      console.error(err);
      setOutput('Failed to parse mantra meaning. Please try again.');
    } finally {
      setLoadingText(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchExplanation(query);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif text-gray-800">{t.mantras_title}</h2>
        <p className="text-gray-600 max-w-lg mx-auto">{t.mantras_desc}</p>
      </div>

      <form onSubmit={handleSubmit} className="relative max-w-xl mx-auto">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.mantras_placeholder}
          className="w-full pl-12 pr-4 py-4 rounded-full border border-orange-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all shadow-sm"
        />
        <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
        <button 
          type="submit"
          disabled={loadingText || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full transition-colors disabled:opacity-50 font-medium"
        >
          {t.explore}
        </button>
      </form>

      <div className="flex flex-wrap justify-center gap-2">
        {suggestions.map(m => (
          <button 
            key={m}
            onClick={() => fetchExplanation(m)}
            className="px-4 py-1.5 bg-orange-50 text-orange-700 rounded-full text-sm font-medium border border-orange-100 hover:bg-orange-100 transition-colors"
          >
            {m}
          </button>
        ))}
      </div>

      {loadingText && (
        <div className="flex flex-col items-center justify-center py-12 text-orange-500 space-y-4">
          <Loader2 className="animate-spin" size={32} />
          <p>{t.uncovering_wisdom}</p>
        </div>
      )}

      {!loadingText && output && (
        <div className="bg-white border border-orange-100 overflow-hidden shadow-sm rounded-2xl">
          <div className="p-4 bg-orange-50/50 border-b border-orange-100 flex items-center justify-between">
            <h3 className="font-serif text-xl text-gray-800">{query}</h3>
          </div>
          
          <div className="p-6 sm:p-8 prose prose-orange max-w-none text-gray-700 text-left">
             <Markdown>{output}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
}
