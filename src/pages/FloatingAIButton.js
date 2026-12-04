import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import FloatingIcon from "../img/FloatingIcon.png";
import AxiosApi from "../api/AxiosApi";
import AnswerView from "../pages/rag/AnswerView";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:8111";

function FloatingAIButton() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "안녕하세요! 🎵\n공연에 관한 궁금한 점을 물어보세요.\n공연 추천, 가격, 장소 등 다양한 정보를 안내해 드릴게요.",
    },
  ]);

  const chatEndRef = useRef(null);

  // AI 기능을 표시할 페이지
  const showButton =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/concertlist" ||
    location.pathname.startsWith("/reservation/detail/");

  // 새 메시지가 추가되면 채팅창 아래로 스크롤
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading, isOpen]);

  // 질문 전송
  const sendMessage = async () => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmedQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const { data } = await AxiosApi.ragChat(trimmedQuestion, "all");

      console.log("AI 응답:", data);

      setMessages((prev) => [
        ...prev,
        {
          role: "answer",
          question: trimmedQuestion,
          result: data,
        },
      ]);
    } catch (error) {
      console.error("AI 채팅 오류:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error.response?.data?.message ||
            "AI 서버 통신 중 오류가 발생했습니다.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Enter 키로 전송
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!showButton) return null;

  return (
    <>
      <style>{`
        .floating-ai-button {
          position: fixed;
          right: 30px;
          bottom: 180px;
          width: 65px;
          height: 65px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, #7765e3, #4b42b9);
          box-shadow: 0 5px 20px rgba(60, 50, 150, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9998;
          transition: transform 0.2s;
        }

        .floating-ai-button:hover {
          transform: scale(1.08);
        }

        .floating-ai-button img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .ai-chat-window {
          position: fixed;
          right: 30px;
          bottom: 260px;
          width: 500px;
          height: 520px;
          max-height: calc(100vh - 140px);
          background: white;
          border-radius: 18px;
          box-shadow: 0 8px 35px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 9999;
          animation: aiPopupOpen 0.2s ease-out;
        }

        @keyframes aiPopupOpen {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ai-chat-header {
          height: 65px;
          padding: 0 18px;
          background: linear-gradient(135deg, #7765e3, #5145bd);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
        }

        .ai-chat-header-title {
          font-size: 16px;
          font-weight: bold;
        }

        .ai-chat-header-subtitle {
          font-size: 11px;
          opacity: 0.85;
          margin-top: 3px;
        }

        .ai-chat-close {
          border: none;
          background: transparent;
          color: white;
          font-size: 25px;
          cursor: pointer;
        }

        .ai-chat-body {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
          background: #f7f7fb;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .ai-message-row {
          display: flex;
          width: 100%;
        }

        .ai-message-row.user {
          justify-content: flex-end;
        }

        .ai-message-row.assistant {
          justify-content: flex-start;
        }

        .ai-message {
          max-width: 82%;
          padding: 11px 14px;
          border-radius: 14px;
          font-size: 13px;
          line-height: 1.6;
          white-space: pre-wrap;
          word-break: break-word;
        }

        .ai-message.user {
          background: #6655d9;
          color: white;
          border-bottom-right-radius: 4px;
        }

        .ai-message.assistant {
          background: white;
          color: #333;
          border: 1px solid #ececf2;
          border-bottom-left-radius: 4px;
        }

        .ai-chat-loading {
          font-size: 12px;
          color: #888;
          padding: 5px;
        }

        .ai-chat-footer {
          padding: 12px;
          display: flex;
          gap: 8px;
          border-top: 1px solid #eee;
          background: white;
          flex-shrink: 0;
        }

        .ai-chat-input {
          flex: 1;
          min-width: 0;
          border: 1px solid #ddd;
          border-radius: 22px;
          padding: 11px 15px;
          outline: none;
          font-size: 13px;
        }

        .ai-chat-input:focus {
          border-color: #6655d9;
        }

        .ai-chat-send {
          width: 42px;
          height: 42px;
          border: none;
          border-radius: 50%;
          background: #6655d9;
          color: white;
          cursor: pointer;
          font-size: 17px;
          flex-shrink: 0;
        }

        .ai-chat-send:disabled {
          background: #bbb;
          cursor: not-allowed;
        }

        @media (max-width: 480px) {
          .ai-chat-window {
            right: 10px;
            bottom: 90px;
            width: calc(100vw - 20px);
            height: min(520px, calc(100vh - 110px));
          }

          .floating-ai-button {
            right: 18px;
            bottom: 18px;
            width: 58px;
            height: 58px;
          }
        }
      `}</style>

      {/* AI 채팅 팝업 */}
      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <div>
              <div className="ai-chat-header-title">🎵 AI 공연 도우미</div>
              <div className="ai-chat-header-subtitle">
                공연 정보를 편하게 물어보세요
              </div>
            </div>

            <button className="ai-chat-close" onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className="ai-chat-body">
            {messages.map((message, index) => (
              <div key={index}>
                {message.role === "answer" ? (
                  <AnswerView
                    question={message.question}
                    result={message.result}
                    onOpenBoard={(id) => {
                      navigate(`/reservation/detail/${id}`);
                      setIsOpen(false);
                    }}
                  />
                ) : (
                  <div className={`ai-message-row ${message.role}`}>
                    <div className={`ai-message ${message.role}`}>
                      {message.content}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="ai-chat-loading">
                AI가 답변을 작성하고 있습니다...
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <div className="ai-chat-footer">
            <input
              className="ai-chat-input"
              type="text"
              placeholder="메시지를 입력하세요..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />

            <button
              className="ai-chat-send"
              onClick={sendMessage}
              disabled={!question.trim() || loading}
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* 오른쪽 아래 플로팅 AI 버튼 */}
      <button
        className="floating-ai-button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="AI 채팅 열기"
      >
        <img src={FloatingIcon} alt="AI" />
      </button>
    </>
  );
}

export default FloatingAIButton;
