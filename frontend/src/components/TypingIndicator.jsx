import React from "react";
import { Bot } from "lucide-react";

const TypingIndicator = () => {
  return (
    <div className="flex gap-3 mb-6">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white flex items-center justify-center">
        <Bot size={16} />
      </div>

      <div className="flex-1 max-w-3xl">
        <div className="inline-block p-4 bg-white border border-green-100 rounded-lg shadow-sm">
          <div className="flex items-center space-x-1">
            <div className="flex space-x-1">
              <div
                className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
            <span className="text-sm text-gray-500 ml-2">
              Propulso is thinking...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
