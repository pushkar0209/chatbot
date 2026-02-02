import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Mic, Volume2, Square, Sparkles } from 'lucide-react';
import { chatWithBot } from '../api';
import { useVoice } from '../hooks/useVoice';

const ChatWindow = () => {
    const [messages, setMessages] = useState([
        { role: 'bot', content: 'Hello! I am your AI assistant. Upload a document to unlock my knowledge.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const {
        isListening,
        transcript,
        setTranscript,
        startListening,
        speak,
        stopSpeaking,
        isSpeaking
    } = useVoice();

    // Auto-fill input when voice transcript changes
    useEffect(() => {
        if (transcript) {
            setInput(prev => prev + (prev ? ' ' : '') + transcript);
            setTranscript(''); // Clear after using
        }
    }, [transcript, setTranscript]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const data = await chatWithBot(input);
            const botMsg = {
                role: 'bot',
                content: data.answer,
                sources: data.sources
            };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'bot', content: 'Sorry, I encountered an error. Please try again.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 flex flex-col h-full relative font-sans">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scroll-smooth">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`group flex gap-5 animate-enter ${msg.role === 'user' ? 'flex-row-reverse' : ''
                        }`}>
                        {/* Avatar */}
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg ${msg.role === 'user'
                                ? 'bg-gradient-to-br from-primary to-accent text-white'
                                : 'glass bg-white/5 text-primary-glow border border-white/10'
                            }`}>
                            {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                        </div>

                        {/* Message Bubble */}
                        <div className={`relative max-w-[80%] md:max-w-[70%] p-5 md:p-6 shadow-xl transition-all duration-300 ${msg.role === 'user'
                                ? 'message-user'
                                : 'message-bot hover:bg-white/5'
                            }`}>
                            <p className="text-[15px] leading-7 tracking-wide whitespace-pre-wrap">{msg.content}</p>

                            {/* TTS Button for Bot */}
                            {msg.role === 'bot' && (
                                <button
                                    onClick={() => isSpeaking ? stopSpeaking() : speak(msg.content)}
                                    className="absolute -right-10 top-2 p-2 rounded-full text-gray-500 hover:text-white hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                    title="Read Aloud"
                                >
                                    {isSpeaking ? <Square size={16} /> : <Volume2 size={16} />}
                                </button>
                            )}

                            {/* Sources */}
                            {msg.sources && msg.sources.length > 0 && (
                                <div className="mt-4 pt-4 border-t border-white/10">
                                    <div className="flex items-center gap-2 mb-2 text-primary-glow text-xs font-bold uppercase tracking-wider">
                                        <Sparkles size={12} />
                                        <span>verified Sources</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {msg.sources.map((src, i) => (
                                            <span key={i} className="text-[11px] bg-black/40 px-3 py-1.5 rounded-lg text-gray-300 border border-white/5 hover:border-primary/30 transition-colors">
                                                {src.source} <span className="text-gray-500 mx-1">•</span> Page {src.page}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex gap-5 animate-enter">
                        <div className="w-10 h-10 rounded-2xl glass bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                            <Loader2 size={20} className="text-primary-glow animate-spin" />
                        </div>
                        <div className="message-bot p-5 flex gap-1.5 items-center h-14">
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} className="h-4" />
            </div>

            {/* Input Area */}
            <div className="p-6 md:p-8 pt-2">
                <form onSubmit={handleSend} className="max-w-4xl mx-auto relative group">
                    {/* Glow Effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>

                    <div className="relative flex items-center gap-2 bg-[#13141f] rounded-2xl border border-white/10 p-2 shadow-2xl">
                        {/* Voice Input Button */}
                        <button
                            type="button"
                            onClick={startListening}
                            className={`p-3 rounded-xl transition-all duration-300 ${isListening
                                    ? 'bg-red-500/10 text-red-500 animate-pulse border border-red-500/20'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                            title="Voice Input"
                        >
                            <Mic size={20} />
                        </button>

                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={isListening ? "Listening..." : "Ask anything about your documents..."}
                            className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-[15px] px-2"
                            style={{ outline: 'none', boxShadow: 'none' }}
                        />

                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className={`p-3 rounded-xl text-white transition-all duration-300 shadow-lg ${loading || !input.trim()
                                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-primary to-accent hover:shadow-primary/25 hover:scale-105 active:scale-95'
                                }`}
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </form>
                <p className="text-center text-[10px] text-gray-600 mt-3 font-medium tracking-wide">
                    Running on DomainChat RAG v1.0 • Powered by OpenAI
                </p>
            </div>
        </div>
    );
};

export default ChatWindow;
