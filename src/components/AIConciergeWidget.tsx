import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageCircle, X, Send, Compass, HelpCircle, Loader2, Award, Landmark } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'guest' | 'chef';
  text: string;
  sources?: { title: string; uri: string }[];
}

export default function AIConciergeWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'chef',
      text: "Konbanwa, respected guest. I am the AI culinary concierge at Sakura Sushi House. Allow me to guide your selection tonight. May I recommend a perfect sake pairing, details about our fresh catches, or explain our charcoal Robata grill?",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputValue;
    if (!textToSend.trim() || isLoading) return;

    // Append users text
    const userMessageId = `user-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: userMessageId, sender: 'guest', text: textToSend },
    ]);

    if (!customText) {
      setInputValue('');
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: textToSend }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Server error occurred');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `chef-${Date.now()}`,
          sender: 'chef',
          text: data.reply,
          sources: data.sources,
        },
      ]);
    } catch (error: any) {
      console.error('Error querying concierge:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          sender: 'chef',
          text: `Forgive me, honorable guest. I encountered a mystical delay resolving your request. Please ensure our servers are connected and try again.\n\n*(Error detail: ${error?.message || 'Connection offline'})*`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const currentPredefinedQueries = [
    'Recommend Sake pairing for Salmon 🍶',
    'Where is the main branch? 📍',
    'What elements are in the A5 Wagyu? 🥩',
    'Ask about Toyosu fresh catches 🐟',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {/* Expanded Chat Dialog */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="w-80 md:w-96 h-[500px] bg-luxe-charcoal border border-white/20 shadow-[0_0_35px_rgba(230,46,45,0.2)] flex flex-col justify-between mb-4 relative"
          >
            {/* Expanded Header */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-luxe-black">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-primary-red flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white">
                    Master Chef Concierge
                  </h4>
                  <span className="text-[9px] text-[#00E460] font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#00E460] rounded-full animate-ping" />
                    OMOTENASHI ACTIVE
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white hover:bg-white/5 p-1 cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages scroll pane */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 custom-scrollbar bg-black/20">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'guest' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 text-xs leading-relaxed font-sans ${
                      msg.sender === 'guest'
                        ? 'bg-primary-red text-white'
                        : 'bg-luxe-charcoal border border-white/10 text-gray-100'
                    }`}
                  >
                    {/* Render message formatting lines simply */}
                    <p className="whitespace-pre-line font-light">{msg.text}</p>

                    {/* Sources grounding refs optionally */}
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-white/10 space-y-1">
                        <span className="text-[8px] text-gray-500 uppercase tracking-widest font-bold block">
                          Verified Culinary Source
                        </span>
                        {msg.sources.map((src, sIdx) => (
                          <a
                            key={sIdx}
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[9px] text-primary-red hover:underline block truncate"
                          >
                            • {src.title || src.uri}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-luxe-charcoal border border-white/10 px-4 py-3 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 text-primary-red animate-spin" />
                    <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-gray-500">
                      Wise Chef Contemplating...
                    </span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Micro recommendations suggestions */}
            <div className="px-4 py-2 bg-black/40 border-t border-white/5 overflow-x-auto hide-scrollbar whitespace-nowrap flex gap-2">
              {currentPredefinedQueries.map((query, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(query)}
                  className="font-mono text-[9px] text-gray-300 hover:text-white bg-white/5 border border-white/10 hover:border-primary-red px-2.5 py-1.5 transition-all flex-shrink-0 cursor-pointer"
                >
                  {query}
                </button>
              ))}
            </div>

            {/* Input Line Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 border-t border-white/10 bg-luxe-black flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask our chef about sake, pairings, details..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-grow bg-white/5 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-primary-red font-light"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-primary-red hover:bg-red-700 text-white p-2 flex items-center justify-center transition-colors disabled:opacity-40 cursor-pointer"
                aria-label="Send Query"
              >
                <Send className="w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkle Bubble Launcher */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary-red hover:bg-red-700 hover:scale-105 active:scale-95 text-white flex items-center justify-center shadow-[0_0_20px_rgba(230,46,45,0.4)] transition-all relative z-40 group cursor-pointer"
        aria-label="Launch AI Concierge"
      >
        {isOpen ? (
          <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
        ) : (
          <MessageCircle className="w-6 h-6 stroke-[2px] animate-pulse" />
        )}
        <span className="absolute -top-1 -left-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
      </button>
    </div>
  );
}
