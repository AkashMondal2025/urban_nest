import React, { createContext, useState } from "react";

type Toast = { id: string; text: string };
const ToastContext = createContext<{ push: (t: string) => void } | undefined>(undefined);

export default function ToastProvider({ children }: { children: React.ReactNode }) {
	const [toasts, setToasts] = useState<Toast[]>([]);
	const push = (text: string) => setToasts((t) => [...t, { id: Date.now().toString(), text }]);

	return (
		<ToastContext.Provider value={{ push }}>
			{children}
			<div className='fixed left-4 top-4 flex flex-col gap-2 z-50'>
				{toasts.map((t) => (
					<div key={t.id} className='bg-black text-white px-4 py-2 rounded shadow'>
						{t.text}
					</div>
				))}
			</div>
		</ToastContext.Provider>
	);
}

export { ToastContext };
