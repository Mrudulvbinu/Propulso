import React from "react";
import Message from "./Message";
import TypingIndicator from "./TypingIndicator";

const ChatContainer = ({ messages, isLoading }) => {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Welcome Banner - shown only on first message */}
        {messages.length === 1 && (
          <div className="text-center mb-8 p-6 bg-white rounded-lg border border-green-100 shadow-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Welcome to Propulso
            </h2>
            <p className="text-gray-600">
              Your AI-powered product manager is ready to help you explore any
              topic.
            </p>
          </div>
        )}

        {/* Messages */}
        <div className="space-y-4">
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
          {isLoading && <TypingIndicator />}
        </div>
      </div>
    </div>
  );
};

export default ChatContainer;
