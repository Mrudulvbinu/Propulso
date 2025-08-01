import React from "react";
import { User, Bot } from "lucide-react";

const Message = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 mb-6 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser
            ? "bg-gray-100 text-gray-600"
            : "bg-gradient-to-br from-green-400 to-green-600 text-white"
        }`}
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>

      <div className={`flex-1 max-w-3xl ${isUser ? "text-right" : ""}`}>
        <div
          className={`inline-block p-4 rounded-lg ${
            isUser
              ? "bg-gray-100 text-gray-900"
              : "bg-white border border-green-100 text-gray-900 shadow-sm"
          }`}
        >
          <div className="prose prose-sm max-w-none">
            {message.content.split("\n").map((line, index) => (
              <React.Fragment key={index}>
                {formatMessageContent(line)}
                {index < message.content.split("\n").length - 1 && <br />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div
          className={`text-xs text-gray-400 mt-1 ${
            isUser ? "text-right" : "text-left"
          }`}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
};

const formatMessageContent = (text) => {
  // Format bullet points
  if (text.trim().startsWith("•") || text.trim().startsWith("-")) {
    return <div className="ml-4 mb-1">{text}</div>;
  }

  // Format bold text
  const boldFormatted = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  return <span dangerouslySetInnerHTML={{ __html: boldFormatted }} />;
};

export default Message;
