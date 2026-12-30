import { siteConfig } from "@/lib/data";

export type QuickReply = { label: string; message: string };

export type WhatsappTeam = "sales" | "technical";

export type BotResponse = {
  text: string;
  quickReplies?: QuickReply[];
  whatsapp?: WhatsappTeam | false;
  /** The WhatsApp message, already written from the chat. */
  message?: string;
  page?: { label: string; path: string };
};

export type ChatTurn = { role: "bot" | "user"; text: string };

// The shared chat backend. The AI keys live there, never in this website.
const CHAT_API =
  process.env.NEXT_PUBLIC_CHAT_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:4000" : "https://websites-chat-api.vercel.app");

/** Sends the conversation to the AI and returns its answer. Never throws. */
export async function getBotReply(turns: ChatTurn[], retry = true): Promise<BotResponse> {
  try {
    const res = await fetch(`${CHAT_API}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site: "coresolutionlabz",
        messages: turns.slice(-30).map((t) => ({ role: t.role === "user" ? "user" : "assistant", content: t.text })),
      }),
      signal: AbortSignal.timeout(30_000),
    });
    const data: { reply?: string; whatsapp?: WhatsappTeam | false; message?: string; page?: { label: string; url: string } } = await res.json();
    if (!data.reply) throw new Error("No reply");
    return {
      text: data.reply,
      whatsapp: data.whatsapp,
      message: data.message,
      page: data.page && { label: data.page.label, path: new URL(data.page.url).pathname },
    };
  } catch {
    if (retry) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return getBotReply(turns, false);
    }
    return { text: "Sorry, I can't answer right now. Message us on WhatsApp and the team will reply.", whatsapp: "sales" };
  }
}

/** Both WhatsApp numbers, the better one for this chat first, with a message that is already written from the chat. */
export function whatsappOptions(turns: ChatTurn[], first: WhatsappTeam = "sales", message = "") {
  const asked = turns.filter((t) => t.role === "user").map((t) => t.text).join(" / ").slice(0, 400);
  const text = message || (asked
    ? `Hi, I was chatting on your website. ${asked}`
    : "Hi! I found you via the CoreSolutionLabz website and I'd like to know more.");
  const link = (number: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  const options = [
    { id: "sales", label: "Quotes and support", href: link(siteConfig.whatsappNumber) },
    { id: "technical", label: "Technical help", href: link(siteConfig.whatsappTechnical) },
  ];
  return first === "technical" ? options.reverse() : options;
}

export const initialGreeting: BotResponse = {
  text: `Hi! I'm the ${siteConfig.name} AI assistant. What would you like to build or improve?`,
  quickReplies: [
    { label: "I need a website", message: "I need a website for my business" },
    { label: "I need an app or software", message: "I need an app or custom software" },
    { label: "How much does it cost?", message: "How much does a project cost?" },
  ],
};
