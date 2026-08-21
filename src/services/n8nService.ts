import axios from "axios";

const QUERY_URL = import.meta.env.VITE_N8N_QUERY_WEBHOOK_URL || "";
const CHAT_URL = import.meta.env.VITE_N8N_CHATBOT_WEBHOOK_URL || "";

export async function sendQuery(payload: Record<string, any>) {
	if (!QUERY_URL) throw new Error("VITE_N8N_QUERY_WEBHOOK_URL not configured");
	const body = { ...payload };
	const res = await axios.post(QUERY_URL, body, {
		headers: { "Content-Type": "application/json" },
	});
	return res.data;
}

export async function sendChatMessage(message: string, sessionId?: string) {
	if (!CHAT_URL) throw new Error("VITE_N8N_CHATBOT_WEBHOOK_URL not configured");
	const body = { message, sessionId };
	const res = await axios.post(CHAT_URL, body, {
		headers: { "Content-Type": "application/json" },
	});
	return res.data;
}
