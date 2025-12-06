import React, { useState, useEffect, useRef, useCallback } from 'react';
import { initializeChat } from '../services/geminiService';
import type { Mood } from '../types';
import { CRISIS_KEYWORDS, CRISIS_HELPLINES } from '../constants';
import type { Chat, GenerateContentResponse } from '@google/genai';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

const CrisisModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-8 max-w-lg w-full shadow-2xl">
            <h2 className="text-2xl font-bold text-red-600 dark:text-red-400">{CRISIS_HELPLINES.title}</h2>
            <p className="mt-4 text-slate-700 dark:text-slate-300">{CRISIS_HELPLINES.message}</p>
            <ul className="mt-4 space-y-2">
                {CRISIS_HELPLINES.services.map(service => (
                    <li key={service.name} className="p-3 bg-slate-100 dark:bg-slate-700 rounded">
                        <span className="font-semibold">{service.name}:</span> {service.contact}
                    </li>
                ))}
            </ul>
            <button
                onClick={onClose}
                className="mt-6 w-full py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition"
            >
                Close
            </button>
        </div>
    </div>
);


const Chatbot: React.FC<{ latestMood?: Mood }> = ({ latestMood }) => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: "Hello! I'm Sweety, your personal companion. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCrisisModal, setShowCrisisModal] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current = initializeChat(latestMood);
  }, [latestMood]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const lowerCaseInput = input.toLowerCase();
    const isCrisis = CRISIS_KEYWORDS.some(keyword => lowerCaseInput.includes(keyword));

    if (isCrisis) {
      setShowCrisisModal(true);
      return;
    }
    
    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        if (!chatRef.current) {
            throw new Error("Chat not initialized");
        }
        const stream = await chatRef.current.sendMessageStream({ message: input });
        
        let aiResponseText = '';
        setMessages(prev => [...prev, { sender: 'ai', text: '...' }]);

        for await (const chunk of stream) {
            aiResponseText += chunk.text;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].text = aiResponseText + '▌';
                return newMessages;
            });
        }
        setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = aiResponseText;
            return newMessages;
        });

    } catch (error) {
        console.error("Error sending message:", error);
        setMessages(prev => [...prev, { sender: 'ai', text: "Sorry, I'm having trouble connecting. Please try again later." }]);
    } finally {
        setIsLoading(false);
    }
  }, [input, isLoading]);

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700">
      {showCrisisModal && <CrisisModal onClose={() => setShowCrisisModal(false)} />}
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${msg.sender === 'user' ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'}`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length-1].sender !== 'ai' && (
             <div className="flex justify-start">
                <div className="max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse delay-75"></div>
                        <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse delay-150"></div>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-full bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 disabled:bg-primary-300 dark:disabled:bg-primary-800 transition-transform transform hover:scale-110"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;