import React from "react";
import Message from "./Message";
import TypingIndicator from "./TypingIndicator";

const SplitChatPage = ({ messages, isLoading, results }) => {
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Left Chat Panel */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <Message key={message.id} message={message} />
            ))}
            {isLoading && <TypingIndicator />}
          </div>
        </div>
      </div>

      {/* Right Documents Panel */}
      <div className="w-1/2 bg-white border-l border-gray-200 p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Related Documents</h2>
        <div className="space-y-3">
          {results.map((doc, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg">
              <div className="font-medium text-blue-600">{doc.title}</div>
              <div className="text-sm text-gray-600 mt-1">{doc.preview}</div>
              <div className="mt-2 flex items-center">
                <span className="inline-block bg-gray-200 rounded px-2 py-0.5 text-xs font-semibold text-gray-700 mr-2">
                  {doc.type.toUpperCase()}
                </span>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline text-sm"
                >
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SplitChatPage;
