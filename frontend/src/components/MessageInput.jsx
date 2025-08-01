import React, { useState, useRef, useEffect } from "react";
import { Send, Loader2 } from "lucide-react";

const MessageInput = ({ onSendMessage, isLoading, disabled }) => {
  const [message, setMessage] = useState("");
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
    }
  }, [message]);

  return (
    <div className="bg-white border-t border-green-100 sticky bottom-0">
      <div className="max-w-4xl mx-auto p-4">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-end gap-3 bg-gray-50 rounded-lg border border-gray-200 focus-within:border-green-300 focus-within:ring-1 focus-within:ring-green-300">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Propulso anything..."
              disabled={disabled}
              className="flex-1 bg-transparent border-none resize-none rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none min-h-[44px] max-h-[120px]"
              rows={1}
            />

            <button
              type="submit"
              disabled={!message.trim() || isLoading || disabled}
              className="flex-shrink-0 m-2 w-8 h-8 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-md flex items-center justify-center transition-colors duration-200"
            >
              {isLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={16} />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
            <span>Press Enter to send, Shift + Enter for new line</span>
            <span>{message.length}/2000</span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MessageInput;
