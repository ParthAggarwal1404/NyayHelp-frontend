import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client/dist/sockjs";
import {
  FaPaperPlane,
  FaArrowLeft,
  FaCircle,
  FaShieldAlt,
  FaGavel,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import { getMessages } from "../api/chat";
import { getCaseById } from "../api/cases";
import { useAuthStore } from "../store/useAuthStore";

export default function Chat() {
  const { caseId } = useParams();
  const user = useAuthStore((s) => s.user);

  const [caseData, setCaseData] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  const stompRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [c, msgs] = await Promise.all([
          getCaseById(caseId),
          getMessages(caseId),
        ]);
        if (!mounted) return;
        setCaseData(c);
        setMessages(msgs);
      } catch (err) {
        toast.error("Failed to load chat");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [caseId]);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS("/chat"),
      reconnectDelay: 4000,
      onConnect: () => {
        setConnected(true);
        client.subscribe(`/topic/chat/${caseId}`, (frame) => {
          try {
            const body = JSON.parse(frame.body);
            setMessages((prev) => [
              ...prev,
              {
                name: body.senderRole === user?.role ? user?.name : "Other",
                role: body.senderRole,
                message: body.content,
                time: new Date().toISOString(),
              },
            ]);
          } catch (e) {
            console.error("Bad frame", e);
          }
        });
      },
      onStompError: () => setConnected(false),
      onWebSocketClose: () => setConnected(false),
    });
    client.activate();
    stompRef.current = client;
    return () => {
      client.deactivate();
    };
  }, [caseId, user?.role, user?.name]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = (e) => {
    e?.preventDefault();
    const content = draft.trim();
    if (!content || !user) return;
    if (!stompRef.current?.connected) {
      toast.error("Not connected — please wait");
      return;
    }
    stompRef.current.publish({
      destination: "/app/send",
      body: JSON.stringify({
        caseId: Number(caseId),
        senderId: user.id,
        senderRole: user.role,
        content,
      }),
    });
    setDraft("");
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-gov-navy" />
      </div>
    );
  }

  return (
    <main id="main" className="min-h-[80vh] bg-gov-paper">
      <ToastContainer position="top-right" />

      {/* Page banner */}
      <section className="bg-gov-hero text-white">
        <div className="max-w-5xl mx-auto px-4 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to={user?.role === "LAWYER" ? "/lawyer/dashboard" : "/client/dashboard"}
              className="text-white hover:text-gov-saffron"
            >
              <FaArrowLeft />
            </Link>
            <div>
              <p className="text-xs uppercase tracking-widest text-gov-saffron">
                Secure Consultation
              </p>
              <h1 className="font-serif text-xl md:text-2xl font-bold">
                Case #{caseId} — {caseData?.title}
              </h1>
              <p className="text-white/70 text-xs">
                {caseData?.category} · {caseData?.location}
              </p>
            </div>
          </div>
          <div
            className={`flex items-center gap-1 text-xs font-semibold ${
              connected ? "text-gov-green" : "text-red-300"
            }`}
          >
            <FaCircle className="text-[10px] animate-pulse" />
            {connected ? "Connected" : "Connecting..."}
          </div>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="bg-white border border-gov-border rounded-md shadow-gov-card flex flex-col h-[72vh] overflow-hidden">
          {/* Privacy bar */}
          <div className="bg-gov-cream border-b border-gov-saffron/40 px-4 py-2 text-xs text-gov-navy flex items-center gap-2">
            <FaShieldAlt className="text-gov-saffron" />
            This conversation is private between you and your{" "}
            {user?.role === "LAWYER" ? "client" : "advocate"}. Do not share OTPs or banking details.
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-3 bg-gov-paper">
            {messages.length === 0 ? (
              <div className="text-center text-gov-muted mt-10 text-sm">
                No messages yet. Start the conversation.
              </div>
            ) : (
              messages.map((m, i) => {
                const mine = m.role === user?.role;
                return (
                  <div
                    key={i}
                    className={`flex ${mine ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[75%] px-4 py-2 rounded-lg shadow-sm ${
                        mine
                          ? "bg-gov-navy text-white rounded-br-sm"
                          : "bg-white border border-gov-border text-gov-text rounded-bl-sm"
                      }`}
                    >
                      {!mine && (
                        <p className="text-xs font-semibold mb-1 text-gov-saffron flex items-center gap-1">
                          <FaGavel /> {m.name} ({m.role})
                        </p>
                      )}
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">
                        {m.message}
                      </p>
                      <p
                        className={`text-[10px] mt-1 text-right ${
                          mine ? "text-white/60" : "text-gov-muted"
                        }`}
                      >
                        {m.time?.slice(11, 16)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSend}
            className="border-t border-gov-border p-3 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your message..."
              className="gov-input flex-1"
            />
            <button
              type="submit"
              disabled={!draft.trim() || !connected}
              className="gov-btn-primary disabled:opacity-50"
              aria-label="Send message"
            >
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
