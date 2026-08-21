import axios from "axios";
import { N8N_QUERY_URL, N8N_CHAT_URL } from "../config";

export async function sendQuery(payload: Record<string, any>) {
	if (!N8N_QUERY_URL) throw new Error("VITE_N8N_QUERY_WEBHOOK_URL not configured");
	const res = await axios.post(N8N_QUERY_URL, payload, {
		headers: { "Content-Type": "application/json" },
	});
	return res.data;
}

export async function sendChatMessage(message: string, sessionId?: string) {
	if (!N8N_CHAT_URL) throw new Error("VITE_N8N_CHATBOT_WEBHOOK_URL not configured");
	const res = await axios.post(
		N8N_CHAT_URL,
		{ message, sessionId },
		{ headers: { "Content-Type": "application/json" } },
	);
	console.log(res);

	return res.data;
}
