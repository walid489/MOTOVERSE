import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Loader2, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Message[]>([
    { role: "model", content: "Welcome to MotoVerse. How may I assist you in finding your perfect machine today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping]);

  const handleSendMessage = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!message.trim() || isTyping) return;

    const userMsg = message.trim();
    setMessage("");
    
    const newHistory = [...chatHistory, { role: "user" as const, content: userMsg }];
    setChatHistory(newHistory);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMsg, history: chatHistory }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      setChatHistory([...newHistory, { role: "model", content: data.reply || "No response received." }]);
    } catch (error) {
      console.error('Chat error:', error);
      setChatHistory([...newHistory, { role: "model", content: "I am experiencing a connection issue. Please ensure your environment is online and API keys are set." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Assistant"
            className="fixed bottom-6 md:bottom-8 right-6 md:right-8 w-14 h-14 md:w-16 md:h-16 bg-red-600 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(220,38,38,0.4)] hover:bg-red-700 hover:scale-105 transition-all z-50 group"
          >
            <MessageSquare size={24} className="text-white relative z-10" />
            <Sparkles size={16} className="text-white absolute top-4 right-4 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 md:bottom-8 right-6 md:right-8 w-[calc(100vw-48px)] md:w-[400px] h-[500px] max-h-[80vh] bg-[#0A0A0A] border border-white/10 shadow-2xl z-50 flex flex-col overflow-hidden sm:rounded-2xl"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-white/5 bg-gradient-to-r from-red-600/10 to-transparent flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-widest uppercase text-[#F5F5F5]">Concierge</h3>
                  <p className="text-[10px] text-red-500 font-mono tracking-widest uppercase">A.I. Active</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {chatHistory.map((msg, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={index} 
                  className={`flex \${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed \${
                      msg.role === 'user' 
                        ? 'bg-red-600 text-white rounded-br-sm' 
                        : 'bg-[#111] border border-white/5 text-gray-300 rounded-bl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-[#111] border border-white/5 rounded-2xl rounded-bl-sm p-4 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[#0A0A0A] border-t border-white/5 shrink-0">
              <form onSubmit={handleSendMessage} className="relative flex items-center">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about a model..."
                  className="w-full bg-[#111] border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-600/50 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!message.trim() || isTyping}
                  className="absolute right-2 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all disabled:opacity-50 disabled:hover:bg-red-600"
                >
                  {isTyping ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
