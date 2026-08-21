import React, { useState } from "react";
import { useChatbot } from "../hooks/useChatbot";
import { motion } from "framer-motion";

export default function ChatbotWidget() {
	const [open, setOpen] = useState(false);
	const { messages, send, loading } = useChatbot();
	const [text, setText] = useState("");

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!text) return;
		await send(text);
		setText("");
	};

	return (
		<div className='fixed right-4 bottom-4 z-50'>
			{/* {open && (
				<motion.div
					initial={{ scale: 0.95, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					className='w-80 bg-white rounded-lg shadow-lg overflow-hidden'
				>
					<div className='p-3 border-b'>
						<div className='font-semibold'>UrbanNest Assistant</div>
						<div className='text-xs text-neutral-500'>
							Hi! 👋 Welcome to UrbanNest. How can I help you today?
						</div>
					</div>
					<div className='p-3 h-56 overflow-auto'>
						{messages.length === 0 && (
							<div className='text-sm text-neutral-500'>
								Suggested: What products do you sell? Where is the shop
								located?
							</div>
						)}
						{messages.map((m) => (
							<div
								key={m.id}
								className={`mt-2 ${m.from === "user" ? "text-right" : ""}`}
							>
								<div
									className={`${m.from === "user" ? "inline-block bg-terracotta text-white" : "inline-block bg-gray-100 text-neutral-800"} px-3 py-2 rounded`}
								>
									{m.text}
								</div>
							</div>
						))}
						{loading && (
							<div className='text-sm text-neutral-500'>
								Assistant is typing...
							</div>
						)}
					</div>
					<form onSubmit={submit} className='p-3 border-t flex gap-2'>
						<input
							value={text}
							onChange={(e) => setText(e.target.value)}
							placeholder='Type a question...'
							className='flex-1 p-2 border rounded'
						/>
						<button
							type='submit'
							className='bg-terracotta text-white px-3 rounded'
						>
							Send
						</button>
					</form>
				</motion.div>
			)} */}
			<button
				// onClick={() => setOpen((v) => !v)}
				onClick={() =>
					(window.location.href =
						"https://akash456789.app.n8n.cloud/webhook/4ebf4167-922c-4cad-a696-f201cfea7bfc/chat")
				}
				className='mt-2 bg-terracotta text-white p-3 rounded-full shadow-lg'
			>
				{open ? "×" : "Ask"}
			</button>
		</div>
	);
}
