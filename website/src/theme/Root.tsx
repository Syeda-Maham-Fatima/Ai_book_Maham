/**
 * Root - Global wrapper component for Docusaurus
 *
 * This component wraps the entire Docusaurus application,
 * allowing us to add global UI elements like the chatbot.
 */
import React from 'react';
import ChatbotIcon from '../components/ChatbotIcon';
import ChatbotModal from '../components/ChatbotModal';
import { useChatbot } from '../hooks/useChatbot';

interface RootProps {
  children: React.ReactNode;
}

export default function Root({ children }: RootProps): JSX.Element {
  const [isChatbotOpen, setChatbotOpen] = React.useState(false);
  const { messages, isLoading, error, sendMessage } = useChatbot();

  return (
    <>
      {children}
      <ChatbotIcon onClick={() => setChatbotOpen(true)} />
      <ChatbotModal
        isOpen={isChatbotOpen}
        onClose={() => setChatbotOpen(false)}
        messages={messages}
        isLoading={isLoading}
        error={error}
        onSendMessage={sendMessage}
      />
    </>
  );
}
