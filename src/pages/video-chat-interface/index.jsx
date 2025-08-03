import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavigation from '../../components/ui/TopNavigation';
import SessionActionBar from '../../components/ui/SessionActionBar';
import ReportModal from '../../components/ui/ReportModal';
import VideoFeed from './components/VideoFeed';
import ChatPanel from './components/ChatPanel';
import ConnectionStatus from './components/ConnectionStatus';
import NotificationSnackbar from './components/NotificationSnackbar';
import { useAuth } from '../../contexts/AuthContext';
import { coinHelpers } from '../../utils/supabase';

const VideoChatInterface = () => {
  const navigate = useNavigate();
  const { user, userProfile, canStartSession, deductCoinsForSession, coinBalance } = useAuth();
  
  // Connection state
  const [connectionStatus, setConnectionStatus] = useState('checking');
  const [sessionDuration, setSessionDuration] = useState(0);
  const [connectionQuality, setConnectionQuality] = useState('good');
  const [currentSession, setCurrentSession] = useState(null);
  
  // Media controls
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  
  // Chat state
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  
  // UI state
  const [showReportModal, setShowReportModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Check if user can start session on component mount
  useEffect(() => {
    checkSessionPermission();
  }, [user]);

  // Mock connection simulation
  useEffect(() => {
    if (connectionStatus === 'connecting') {
      const connectTimer = setTimeout(() => {
        setConnectionStatus('connected');
        addNotification({
          id: Date.now(),
          type: 'success',
          title: 'Connected!',
          message: 'You are now connected with a stranger'
        });
      }, 3000);

      return () => clearTimeout(connectTimer);
    }
  }, [connectionStatus]);

  // Session duration timer
  useEffect(() => {
    let interval;
    if (connectionStatus === 'connected') {
      interval = setInterval(() => {
        setSessionDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [connectionStatus]);

  // Mock typing simulation
  useEffect(() => {
    if (connectionStatus === 'connected') {
      const typingTimer = setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          // Add a new message from stranger
          const newMessage = {
            id: Date.now(),
            sender: 'stranger',
            content: 'This is such a cool platform! 🎉',
            timestamp: new Date(),
            type: 'text'
          };
          setMessages(prev => [...prev, newMessage]);
        }, 2000);
      }, 10000);

      return () => clearTimeout(typingTimer);
    }
  }, [connectionStatus]);

  const checkSessionPermission = async () => {
    if (!user) {
      navigate('/landing-page', { state: { showAuth: true } });
      return;
    }

    // Check if user can start a session (coin balance and limits)
    const sessionType = 'chat'; // Default to chat, can be made dynamic
    const { canStart, error } = await canStartSession(sessionType);
    
    if (!canStart) {
      if (coinBalance === 0) {
        addNotification({
          id: Date.now(),
          type: 'error',
          title: 'Insufficient Coins',
          message: 'You need coins to start a chat session'
        });
        setTimeout(() => navigate('/pricing-plans'), 2000);
      } else if (userProfile?.role === 'free' && userProfile?.monthly_chats_used >= 15) {
        addNotification({
          id: Date.now(),
          type: 'error',
          title: 'Monthly Limit Reached',
          message: 'You have reached your free monthly limit'
        });
        setTimeout(() => navigate('/usage-dashboard'), 2000);
      }
      return;
    }

    // If user can start session, initialize connection
    initializeSession(sessionType);
  };

  const initializeSession = async (sessionType) => {
    try {
      setConnectionStatus('connecting');
      
      // Deduct coins for the session
      const coinCost = sessionType === 'video' ? 2 : 1;
      const { success, error } = await deductCoinsForSession(coinCost);
      
      if (!success) {
        throw new Error(error?.message || 'Failed to deduct coins');
      }

      // Create session record
      const { data: session, error: sessionError } = await coinHelpers?.createChatSession(
        user?.id,
        sessionType,
        [] // interests can be passed from context
      );

      if (sessionError) {
        throw new Error(sessionError?.message);
      }

      setCurrentSession(session);

      addNotification({
        id: Date.now(),
        type: 'info',
        title: 'Finding match...',
        message: 'Looking for someone to chat with'
      });

    } catch (error) {
      console.error('Session initialization error:', error);
      addNotification({
        id: Date.now(),
        type: 'error',
        title: 'Session Failed',
        message: error?.message || 'Could not start session'
      });
      
      setTimeout(() => navigate('/usage-dashboard'), 2000);
    }
  };

  const addNotification = (notification) => {
    setNotifications(prev => [...prev, notification]);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev?.filter(n => n?.id !== notification?.id));
    }, 5000);
  };

  const handleNext = async () => {
    // End current session first
    if (currentSession?.id) {
      await coinHelpers?.endChatSession(currentSession?.id, sessionDuration);
    }

    setConnectionStatus('connecting');
    setSessionDuration(0);
    setMessages([]);
    
    addNotification({
      id: Date.now(),
      type: 'info',
      title: 'Finding new match...',
      message: 'Looking for another stranger to chat with'
    });

    // Check permission and start new session
    await checkSessionPermission();
  };

  const handleDisconnect = async () => {
    // End current session
    if (currentSession?.id) {
      await coinHelpers?.endChatSession(currentSession?.id, sessionDuration);
    }

    setConnectionStatus('disconnected');
    addNotification({
      id: Date.now(),
      type: 'info',
      title: 'Disconnected',
      message: 'You have left the chat session'
    });
    
    setTimeout(() => {
      navigate('/usage-dashboard');
    }, 2000);
  };

  const handleMute = () => {
    setIsMuted(!isMuted);
    addNotification({
      id: Date.now(),
      type: 'info',
      title: isMuted ? 'Microphone enabled' : 'Microphone muted',
      message: isMuted ? 'You can now speak' : 'Your microphone is muted'
    });
  };

  const handleCamera = () => {
    setIsCameraOff(!isCameraOff);
    addNotification({
      id: Date.now(),
      type: 'info',
      title: isCameraOff ? 'Camera enabled' : 'Camera disabled',
      message: isCameraOff ? 'Your camera is now on' : 'Your camera is now off'
    });
  };

  const handleReport = () => {
    setShowReportModal(true);
  };

  const handleReportSubmit = (reportData) => {
    console.log('Report submitted:', reportData);
    addNotification({
      id: Date.now(),
      type: 'success',
      title: 'Report submitted',
      message: 'Thank you for helping keep AnonChat safe'
    });
    setShowReportModal(false);
  };

  const handleSendMessage = (message) => {
    setMessages(prev => [...prev, message]);
    
    // Simulate stranger response
    setTimeout(() => {
      const responses = [
        "That\'s interesting!",
        "I agree with you",
        "Tell me more about that",
        "Haha, that's funny! 😄",
        "I see what you mean",
        "That\'s a great point!"
      ];
      
      const randomResponse = responses?.[Math.floor(Math.random() * responses?.length)];
      const strangerMessage = {
        id: Date.now() + 1,
        sender: 'stranger',
        content: randomResponse,
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, strangerMessage]);
    }, 1000 + Math.random() * 2000);
  };

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
    localStorage.setItem('selectedLanguage', language);
    addNotification({
      id: Date.now(),
      type: 'info',
      title: 'Language changed',
      message: `Interface language changed to ${language}`
    });
  };

  const handleNotificationDismiss = (notificationId) => {
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
  };

  // Show loading/permission check screen
  if (connectionStatus === 'checking') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Checking permissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <TopNavigation
        sessionActive={connectionStatus === 'connected'}
        onReportClick={handleReport}
        onLanguageChange={handleLanguageChange}
      />

      {/* Main Content */}
      <div className="pt-16 h-screen flex flex-col">
        {/* Connection Status Bar */}
        <div className="px-4 py-3 border-b border-border bg-surface">
          <ConnectionStatus
            status={connectionStatus}
            quality={connectionQuality}
            duration={sessionDuration}
          />
          
          {/* Coin Balance Display */}
          {user && (
            <div className="mt-2 text-sm text-muted-foreground">
              Coins remaining: {coinBalance}
            </div>
          )}
        </div>

        {/* Video Chat Interface */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Video Section */}
          <div className="flex-1 p-4 relative">
            {/* Main Video Feed (Stranger) */}
            <VideoFeed
              isLocalVideo={false}
              connectionStatus={connectionStatus}
              isCameraOff={false}
              className="w-full h-full min-h-80 lg:min-h-96"
            />
            
            {/* Picture-in-Picture Local Video */}
            <div className="absolute bottom-4 right-4 w-32 h-24 lg:w-40 lg:h-30">
              <VideoFeed
                isLocalVideo={true}
                connectionStatus={connectionStatus}
                onToggleCamera={handleCamera}
                isCameraOff={isCameraOff}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Chat Panel */}
          <div className="w-full lg:w-96 lg:border-l border-border">
            <ChatPanel
              messages={messages}
              onSendMessage={handleSendMessage}
              isTyping={isTyping}
              className="h-80 lg:h-full"
            />
          </div>
        </div>
      </div>

      {/* Session Action Bar */}
      <SessionActionBar
        onNext={handleNext}
        onReport={handleReport}
        onMute={handleMute}
        onCamera={handleCamera}
        onDisconnect={handleDisconnect}
        connectionStatus={connectionStatus}
        isMuted={isMuted}
        isCameraOff={isCameraOff}
      />

      {/* Report Modal */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        onSubmit={handleReportSubmit}
        reportedUser={{ id: 'stranger_123', type: 'anonymous' }}
      />

      {/* Notifications */}
      <NotificationSnackbar
        notifications={notifications}
        onDismiss={handleNotificationDismiss}
      />
    </div>
  );
};

export default VideoChatInterface;