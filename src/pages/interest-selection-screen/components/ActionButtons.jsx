import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const ActionButtons = ({ 
  hasSelections = false, 
  onStartChat, 
  onSkip 
}) => {
  const navigate = useNavigate();

  const handleStartChat = () => {
    onStartChat?.();
    navigate('/video-chat-interface');
  };

  const handleSkip = () => {
    onSkip?.();
    navigate('/video-chat-interface');
  };

  return (
    <div className="space-y-4">
      {/* Primary Action */}
      <Button
        variant="default"
        size="lg"
        fullWidth
        iconName="MessageCircle"
        iconPosition="left"
        onClick={handleStartChat}
        className={`spring-transition ${hasSelections ? 'elevation-6' : ''}`}
      >
        {hasSelections ? 'Start Chatting' : 'Start Random Chat'}
      </Button>

      {/* Secondary Action */}
      <Button
        variant="outline"
        size="default"
        fullWidth
        iconName="SkipForward"
        iconPosition="left"
        onClick={handleSkip}
      >
        Skip & Chat Now
      </Button>

      {/* Helper Text */}
      <p className="text-center text-sm text-muted-foreground">
        {hasSelections 
          ? "We'll match you with people who share similar interests" :"Or skip to chat with anyone randomly"
        }
      </p>
    </div>
  );
};

export default ActionButtons;