import { useState, useRef } from "react";
import { sendChatMessage } from "../services/n8nService";

export function useChatbot() {
	const [messages, setMessages] = useState<{ id: string; from: "user" | "bot"; text: string }[]>(
		[],
	);
	const [loading, setLoading] = useState(false);

	const sessionIdRef = useRef<string>(() => Math.random().toString(36).slice(2));

	const send = async (text: string) => {
		setMessages((m) => [...m, { id: Date.now().toString(), from: "user", text }]);
		setLoading(true);
		try {
			const resp = await sendChatMessage(text, sessionIdRef.current);
			const botText = resp?.reply || "Sorry, I could not get a response.";
			setMessages((m) => [
				...m,
				{ id: Date.now().toString() + "b", from: "bot", text: botText },
			]);
		} catch (err: any) {
			setMessages((m) => [
				...m,
				{
					id: Date.now().toString() + "e",
					from: "bot",
					text: "Error: " + (err.message || "Network error"),
				},
			]);
		} finally {
			setLoading(false);
		}
	};

	return { messages, send, loading };
}
