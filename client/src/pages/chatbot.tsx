import { useState, useRef, useEffect } from "react";
import { Send, MessageCircle, Loader2, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import MessageFeedback from "@/components/message-feedback";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  feedback?: {
    type: 'up' | 'down';
    comment: string;
    id: string;
    timestamp: string;
  };
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Get user name from localStorage
  const storedUserRaw =
    typeof window !== "undefined" ? localStorage.getItem("user") : null;
  const storedUser = storedUserRaw
    ? JSON.parse(storedUserRaw)
    : (undefined as any);
  const currentUserName: string | undefined = storedUser?.name;
  const currentUserId: number | undefined = storedUser?.id;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/qa`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: inputMessage,
          chat_history: messages.slice(-10).map((m) => ({
            role: m.type === 'user' ? 'user' : 'assistant',
            content: m.content,
          })),
          userName: currentUserName,
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();

      const botMessage: Message = {
        id: data.message_id,
        type: 'bot',
        content: data.answer,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to get response. Try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const sendFeedback = async (
    msg_id: string,
    feedbackType: 'up' | 'down',
    comment: string,
    feedbackId?: string
  ): Promise<{ success: boolean; feedback_id?: string }> => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message_id: msg_id,
          feedback: feedbackType === 'up' ? 'positive' : 'negative',
          comments: comment,
          feedback_id: feedbackId ? feedbackId : null,
        }),
      });

      const data = await response.json();

      if (data.success && data.feedback_id) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === msg_id
              ? {
                  ...m,
                  feedback: {
                    id: data.feedback_id,
                    type: feedbackType,
                    comment: comment || "",
                    timestamp: new Date().toISOString(),
                  },
                }
              : m
          )
        );

        return { success: true, feedback_id: data.feedback_id };
      } else {
        console.error('Feedback failed:', data);
        return { success: false };
      }
    } catch (err) {
      console.error('Error sending feedback:', err);
      return { success: false };
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const suggestionQuestions = [
    "What is renewable energy?",
    "How can I contribute to clean and green energy?",
    "Explain the concept of green hydrogen",
  ];

  const handleSuggestionClick = (q: string) => setInputMessage(q);

  const isChatEmpty = messages.length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f4f9fb] via-[#f9fcfa] to-[#f2f8f6] flex flex-col">
      {/*  Main Container  */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-4">
        {/*  Messages Area  */}
        <div
          className={`flex-1 overflow-y-auto pb-40 sm:pb-32 ${
            isChatEmpty ? "flex items-center justify-center" : ""
          }`}
        >
          {/* Empty State */}
          {isChatEmpty && (
            <div className="text-center px-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#67bce4] to-[#47d17a] rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl">
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#67bce4] via-[#47d17a] to-[#47d17a] bg-clip-text text-transparent mb-2">
                I am scientia.ai, your RE prof
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Ask me anything about renewable energy and hydrogen technology
              </p>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-8 py-6 px-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex items-start gap-3 max-w-[80%] ${
                    msg.type === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0 ${
                      msg.type === "user"
                        ? "bg-gradient-to-br from-[#47d17a] to-[#67bce4]"
                        : "bg-gradient-to-br from-[#47d17a] to-[#67bce4]"
                    }`}
                  >
                    {msg.type === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <MessageCircle className="w-4 h-4 text-white" />
                    )}
                  </div>

                  {/* Message Content */}
                  {msg.type === "user" ? (
                    <div className="relative px-4 py-3 rounded-2xl shadow-sm border bg-gradient-to-br from-[#47d17a] to-[#67bce4] text-white border-[#47d17a]/40">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                      <p className="text-xs mt-1 text-green-100">
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  ) : (
                    <div className="flex-1">
                      <div className="prose prose-sm max-w-none text-gray-800">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-gray-400">
                          {formatTime(msg.timestamp)}
                        </p>
                        <MessageFeedback
                          messageId={msg.id}
                          existingFeedback={msg.feedback}
                          onSubmit={async ({
                            messageId,
                            feedbackType,
                            comment,
                            feedbackId,
                          }) => {
                            return await sendFeedback(
                              messageId,
                              feedbackType,
                              comment,
                              feedbackId
                            );
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#47d17a] to-[#67bce4] flex items-center justify-center shadow-sm">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-[#47d17a] rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-[#47d17a] rounded-full animate-bounce"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <div
                      className="w-2 h-2 bg-[#47d17a] rounded-full animate-bounce"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div
          className={`w-full transition-all duration-300 ${
            isChatEmpty
              ? "flex flex-col items-center justify-center flex-1 pb-20"
              : "fixed left-0 right-0 bg-gradient-to-t from-[#f4f9fb]/90 to-transparent backdrop-blur-sm \
                 p-4 sm:p-4 \
                 pb-20 sm:pb-4 \
                 bottom-4 sm:bottom-0"
          }`}
        >
          <div
            className={`w-full ${
              isChatEmpty ? "max-w-2xl" : "max-w-4xl mx-auto"
            }`}
          >
            {/* Suggestions */}
            {isChatEmpty && (
              <div className="mb-4 flex flex-wrap justify-center gap-2">
                {suggestionQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(q)}
                    className="px-4 py-2 text-sm rounded-full bg-white/80 backdrop-blur-sm text-[#2b7a4b] border border-[#47d17a]/30 hover:bg-white hover:shadow-md transition-all duration-200"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <div className="flex gap-3 items-center bg-white/90 rounded-3xl shadow-xl border border-[#47d17a]/30 p-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask anything..."
                className="flex-1 px-5 py-3 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="w-11 h-11 rounded-full bg-gradient-to-r from-[#47d17a] to-[#67bce4] text-white flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-2">
              scientia.ai specializes in renewable energy and hydrogen technology
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
