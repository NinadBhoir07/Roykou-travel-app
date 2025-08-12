import React from 'react';
import { Send, Sparkles, MessageCircle } from 'lucide-react';
import useChat from '../../hooks/useChat';

const ChatTab = () => {
  const { chatMessages, inputMessage, setInputMessage, isLoading, handleSendMessage } = useChat();

  const quickSuggestions = [
    'Plan a 5-day trip to Paris',
    'Find budget hotels in Tokyo',
    'Best restaurants in Rome',
    'Adventure activities in New Zealand'
  ];

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="bg-white border-b border-gray-200 p-6 shadow-sm">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <MessageCircle className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Travel Buddy
            </h2>
            <p className="text-gray-600">Your personal travel assistant powered by AI</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {chatMessages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs md:max-w-md lg:max-w-lg px-6 py-4 rounded-2xl shadow-sm ${
                msg.type === 'user' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                  : 'bg-white text-gray-800 border border-gray-100'
              }`}>
                {msg.type === 'ai' && (
                  <div className="flex items-center space-x-2 mb-2">
                    <Sparkles size={16} className="text-blue-500" />
                    <span className="text-xs font-medium text-blue-600">AI Assistant</span>
                  </div>
                )}
                <p className="text-sm leading-relaxed">{msg.message}</p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white px-6 py-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles size={16} className="text-blue-500" />
                  <span className="text-xs font-medium text-blue-600">AI Assistant</span>
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {chatMessages.length <= 2 && (
          <div className="max-w-4xl mx-auto mt-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center space-x-2">
              <Sparkles size={16} className="text-blue-500" />
              <span>Quick suggestions:</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {quickSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputMessage(suggestion)}
                  className="p-4 text-left bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md"
                >
                  <span className="text-sm text-gray-700 font-medium">{suggestion}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="bg-white border-t border-gray-200 p-6 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about destinations, hotels, activities, weather..."
              className="flex-1 px-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatTab;