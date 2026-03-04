import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageSquare, Send, X, Sparkles, Bot, User, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'أهلاً بك. أنا مساعد الحقيقة الرقمي لمنصة توثيق. كيف يمكنني مساعدتك في فهم البيانات أو البحث عن المعلومات اليوم؟' }
  ]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch current stats to provide context to the AI
    fetch('/api/v1/public/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error('Error fetching stats for AI:', err));
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const context = stats ? `
        Current Platform Stats:
        - Total Martyrs: ${stats.total}
        - Children: ${stats.children}
        - Women: ${stats.women}
        - Regions documented: ${stats.regions?.map((r: any) => `${r.region} (${r.count})`).join(', ')}
      ` : 'Stats are currently being updated.';

      const systemInstruction = `
        You are "مساعد الحقيقة الرقمي" (Digital Truth Assistant) for the "Tawtheeq" (توثيق) platform.
        Your mission is to provide accurate, respectful, and factual information about the documented events and victims in Gaza and Lebanon.
        
        Guidelines:
        1. Always speak in Arabic (Modern Standard Arabic).
        2. Be extremely respectful and empathetic. Use terms like "رحمهم الله" when mentioning martyrs.
        3. Use the provided context for statistics. If you don't know a specific detail, be honest.
        4. Do not engage in political debates; focus on the humanitarian and documentation aspect.
        5. Encourage users to explore the interactive map and the martyrs registry.
        6. Keep your answers concise but informative.
        
        ${context}
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction,
        },
      });

      const botText = response.text || 'عذراً، لم أتمكن من معالجة طلبك حالياً.';
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'bot', text: 'عذراً، واجهت مشكلة تقنية في الاتصال. يرجى المحاولة لاحقاً.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 left-8 z-50 p-4 bg-red-600 text-white rounded-full shadow-2xl shadow-red-900/40 hover:scale-110 transition-all group ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles className="group-hover:rotate-12 transition-transform" size={28} />
        <span className="absolute -top-2 -right-2 bg-slate-900 text-[10px] px-2 py-1 rounded-full font-bold">AI</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 left-8 z-50 w-[400px] max-w-[calc(100vw-4rem)] h-[600px] max-h-[calc(100vh-8rem)] bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">مساعد الحقيقة الرقمي</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-slate-400 font-medium">متصل بالبيانات الحية</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-red-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
                      {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-red-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <Loader2 size={16} className="animate-spin text-red-600" />
                    <span className="text-xs text-slate-500 font-medium">جاري تحليل البيانات...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Disclaimer */}
            <div className="px-6 py-2 bg-amber-50 border-y border-amber-100 flex items-center gap-2">
              <AlertCircle size={12} className="text-amber-600" />
              <p className="text-[9px] text-amber-700 font-medium">
                هذا المساعد يعتمد على الذكاء الاصطناعي، يرجى دائماً مراجعة السجلات الرسمية للتحقق النهائي.
              </p>
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white border-t border-slate-100">
              <div className="relative">
                <input
                  type="text"
                  placeholder="اسأل عن إحصائية أو حدث معين..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  className="w-full pr-4 pl-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
