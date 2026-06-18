import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Deity, Language } from '../types';
import { Send, Loader2, User, Sparkles } from 'lucide-react';
import Markdown from 'react-markdown';
import { TRANSLATIONS } from '../translations';

interface Props {
  deity: Deity;
  language: Language;
}

export function ChatInterface({ deity, language }: Props) {
  const t = TRANSLATIONS[language];
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'pujari',
      text: `${t.welcome_message} ${deity}?`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Update welcome message if deity/language changes and only 1 message exists
  useEffect(() => {
    setMessages(prev => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{
          id: 'welcome',
          role: 'pujari',
          text: `${t.welcome_message} ${deity}?`
        }];
      }
      return prev;
    });
  }, [deity, language, t.welcome_message]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text, deity, language })
      });
      const data = await response.json();
      
      const pujariMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'pujari',
        text: data.result || t.interrupted
      };
      setMessages(prev => [...prev, pujariMessage]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'pujari',
        text: t.disruption
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto h-[600px] flex flex-col bg-white border border-orange-100 rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-500">
      {/* Header */}
      <div className="bg-orange-50/80 p-4 border-b border-orange-100 text-center relative shrink-0">
         <h2 className="font-serif text-lg text-gray-800">{t.chat_title}</h2>
         <p className="text-xs text-orange-600 font-medium tracking-wide uppercase">{t.chat_subtitle}</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-gradient-to-b from-white to-orange-50/30 text-left">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] space-x-3 gap-y-2 flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`flex w-full space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className="shrink-0 flex items-end">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-orange-100 text-orange-600' : 'bg-orange-500 text-white'}`}>
                    {msg.role === 'user' ? <User size={16} /> : <Sparkles size={16} />}
                  </div>
                </div>
                <div className={`px-4 py-3 rounded-2xl ${msg.role === 'user' ? 'bg-orange-100 text-orange-900 rounded-br-sm' : 'bg-white border text-left border-orange-100 text-gray-800 rounded-bl-sm shadow-sm'}`}>
                  {msg.role === 'pujari' ? (
                    <div className="prose prose-orange prose-sm max-w-none text-gray-800 py-1">
                      <Markdown>{msg.text}</Markdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap text-left">{msg.text}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="flex space-x-3 max-w-[85%]">
               <div className="shrink-0 flex items-end">
                  <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center">
                    <Sparkles size={16} />
                  </div>
               </div>
               <div className="px-5 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm rounded-bl-sm">
                  <Loader2 className="animate-spin text-orange-400" size={20} />
               </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-orange-100 shrink-0">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={t.chat_placeholder}
            className="w-full bg-gray-50 border border-gray-200 rounded-full pl-5 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-500 transition-all text-sm"
          />
          <button 
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors disabled:opacity-50"
          >
            <Send size={16} className="-ml-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
