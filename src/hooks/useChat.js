import { useState } from 'react';

const useChat = () => {
  const [chatMessages, setChatMessages] = useState([
    { type: 'ai', message: 'Hi! I\'m your AI travel buddy. Where would you like to explore today?' },
    { type: 'ai', message: 'I can help you plan itineraries, find hotels, suggest activities, and much more!' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (inputMessage.trim()) {
      const userMessage = inputMessage;
      setChatMessages(prev => [...prev, { type: 'user', message: userMessage }]);
      setInputMessage('');
      setIsLoading(true);

      // Simulate AI response
      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          type: 'ai',
          message: 'Great choice! I\'d love to help you plan that trip. Let me create a personalized itinerary based on your preferences. What\'s your budget range and how many days are you planning to stay?'
        }]);
        setIsLoading(false);
      }, 1500);
    }
  };

  return {
    chatMessages,
    inputMessage,
    setInputMessage,
    isLoading,
    handleSendMessage
  };
};

export default useChat;