import React, { useState, useRef, useEffect } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ChatPanel = ({ 
  messages = [], 
  onSendMessage,
  isTyping = false,
  className = ""
}) => {
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const mockMessages = [
    {
      id: 1,
      sender: 'stranger',
      content: 'Hello! How are you doing today?',
      timestamp: new Date(Date.now() - 300000),
      type: 'text'
    },
    {
      id: 2,
      sender: 'you',
      content: 'Hi there! I\'m doing great, thanks for asking. How about you?',
      timestamp: new Date(Date.now() - 240000),
      type: 'text'
    },
    {
      id: 3,
      sender: 'stranger',
      content: 'Pretty good! Nice to meet someone friendly here 😊',
      timestamp: new Date(Date.now() - 180000),
      type: 'text'
    },
    {
      id: 4,
      sender: 'you',
      content: 'Same here! Where are you from?',
      timestamp: new Date(Date.now() - 120000),
      type: 'text'
    },
    {
      id: 5,
      sender: 'stranger',
      content: 'I\'m from Canada. What about you?',
      timestamp: new Date(Date.now() - 60000),
      type: 'text'
    }
  ];

  const displayMessages = messages?.length > 0 ? messages : mockMessages;

  const commonEmojis = ['😊', '😂', '❤️', '👍', '👎', '😢', '😮', '😡', '🤔', '👋', '🙏', '🎉'];

  useEffect(() => {
    scrollToBottom();
  }, [displayMessages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (newMessage?.trim()) {
      const message = {
        id: Date.now(),
        sender: 'you',
        content: newMessage?.trim(),
        timestamp: new Date(),
        type: 'text'
      };
      
      onSendMessage?.(message);
      setNewMessage('');
      setShowEmojiPicker(false);
      inputRef?.current?.focus();
    }
  };

  const handleEmojiClick = (emoji) => {
    setNewMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
    inputRef?.current?.focus();
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage(e);
    }
  };

  return (
    <div className={`flex flex-col h-full bg-surface border border-border rounded-lg elevation-1 ${className}`}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
          <h3 className="font-medium text-foreground">Chat</h3>
        </div>
        <div className="text-xs text-muted-foreground">
          Connected
        </div>
      </div>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {displayMessages?.map((message) => (
          <div
            key={message?.id}
            className={`flex ${message?.sender === 'you' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message?.sender === 'you' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
              }`}
            >
              <p className="text-sm break-words">{message?.content}</p>
              <p className={`text-xs mt-1 ${
                message?.sender === 'you' ?'text-primary-foreground opacity-70' :'text-muted-foreground opacity-70'
              }`}>
                {formatTime(message?.timestamp)}
              </p>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-1">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-xs ml-2">Stranger is typing...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      {/* Emoji Picker */}
      {showEmojiPicker && (
        <div className="border-t border-border p-3">
          <div className="grid grid-cols-6 gap-2">
            {commonEmojis?.map((emoji, index) => (
              <button
                key={index}
                onClick={() => handleEmojiClick(emoji)}
                className="p-2 text-lg hover:bg-muted rounded spring-transition"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Message Input */}
      <div className="p-4 border-t border-border">
        <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
          <div className="flex-1">
            <Input
              ref={inputRef}
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="resize-none"
            />
          </div>
          
          <Button
            type="button"
            variant="ghost"
            size="icon"
            iconName="Smile"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="shrink-0"
          />
          
          <Button
            type="submit"
            variant="default"
            size="icon"
            iconName="Send"
            disabled={!newMessage?.trim()}
            className="shrink-0"
          />
        </form>
      </div>
    </div>
  );
};

export default ChatPanel;