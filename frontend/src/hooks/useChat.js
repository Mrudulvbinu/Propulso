import { useState, useCallback, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Step 1: Import navigate
import { sendMessage } from "../utils/api";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [results, setResults] = useState([]); // Step 2: store docs or related assets
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate(); // Step 1: Instantiate navigate hook

  // Track if we already triggered navigation to split screen
  const [hasNavigatedToSplit, setHasNavigatedToSplit] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = useCallback((message) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        timestamp: new Date().toISOString(),
        ...message,
      },
    ]);
  }, []);

  const sendChatMessage = useCallback(
    async (messageText) => {
      if (!messageText.trim()) return;

      setError(null);

      // Add user message
      const userMessage = {
        role: "user",
        content: messageText.trim(),
      };
      addMessage(userMessage);

      setIsLoading(true);

      try {
        // Prepare conversation history
        const conversation = messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        }));

        // Call backend
        const response = await sendMessage(messageText, conversation);

        // Add AI response
        const aiMessage = {
          role: "assistant",
          content: response.message,
        };
        addMessage(aiMessage);

        // Step 2: Save docs or results from response (if any)
        setResults(response.docs || []);

        // Step 4: On first AI reply, navigate to split screen
        const aiRepliesCount = messages.filter(
          (m) => m.role === "assistant"
        ).length;

        if (aiRepliesCount === 0 && !hasNavigatedToSplit) {
          setHasNavigatedToSplit(true);
          navigate("/split");
        }
      } catch (err) {
        setError(err.message);
        console.error("Chat error:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, addMessage, hasNavigatedToSplit, navigate]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setResults([]); // Clear results too on reset
    setHasNavigatedToSplit(false);
  }, []);

  return {
    messages,
    results, // expose results array to use in components/pages
    isLoading,
    error,
    sendMessage: sendChatMessage,
    clearMessages,
    messagesEndRef,
  };
};
