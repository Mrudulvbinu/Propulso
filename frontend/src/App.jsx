import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import MessageInput from "./components/MessageInput";
import SplitChatPage from "./components/SplitChatPage";
import ChatContainer from "./components/ChatContainer";

function App() {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I'm Propulso, your AI product manager...",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendMessage = async (newMessage) => {
    // Add user message immediately
    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: newMessage,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Check for trigger words
    const triggerWords = ["hi", "hello"];
    const shouldSplit = triggerWords.includes(newMessage.toLowerCase());

    // Set 5 second delay
    setTimeout(() => {
      if (shouldSplit) {
        setResults([
          {
            type: "pdf",
            url: "https://arxiv.org/pdf/2103.00020.pdf",
            title: "Sample Research Paper",
            preview: "This paper discusses recent advances in AI technology...",
          },
          {
            type: "docx",
            url: "https://example.com/sample.docx",
            title: "Product Requirements Document",
            preview: "Contains detailed product specifications...",
          },
        ]);
        navigate("/split");
      }

      // Add response message
      const aiMessage = {
        id: Date.now().toString(),
        role: "assistant",
        content: shouldSplit
          ? "Here are some documents that might help:"
          : `You said: "${newMessage}"`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 5000); // 5 second delay
  };

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ChatContainer messages={messages} isLoading={isLoading} />
              <MessageInput
                onSendMessage={handleSendMessage}
                isLoading={isLoading}
                disabled={false}
              />
            </>
          }
        />
        <Route
          path="/split"
          element={
            <SplitChatPage
              messages={messages}
              isLoading={isLoading}
              results={results}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
