import React, { useState } from "react";
import { sendQuery } from "../services/n8nService";

const categories = [
	"Product Inquiry",
	"Order/Shopping Question",
	"Store Information",
	"Delivery",
	"Feedback",
	"Other",
];

import { N8N_FORM_URL } from "../config";
export default function QueryForm() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [category, setCategory] = useState(categories[0]);
	const [message, setMessage] = useState("");
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState<string | undefined>();

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!name || !email || !message) {
			setStatus("Please fill required fields");
			return;
		}
		setLoading(true);
		const payload = {
			name,
			email,
			phone,
			category,
			message,
			source: "UrbanNest Website",
			submittedAt: new Date().toISOString(),
		};
		try {
			await sendQuery(payload);
			setStatus("success");
			setName("");
			setEmail("");
			setPhone("");
			setMessage("");
		} catch (err: any) {
			setStatus("error: " + (err.message || "Network"));
		} finally {
			setLoading(false);
		}
	};

	return (
		<form id='query' onSubmit={submit} className='bg-white p-6 rounded-md shadow-sm'>
			<h3 className='font-semibold'>How Can We Help?</h3>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-3 mt-3'>
				<label className='block'>
					<span className='text-sm'>Name</span>
					<input
						className='mt-1 w-full p-2 border rounded'
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
					/>
				</label>
				<label className='block'>
					<span className='text-sm'>Email</span>
					<input
						type='email'
						className='mt-1 w-full p-2 border rounded'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
				</label>
				<label className='block'>
					<span className='text-sm'>Phone (optional)</span>
					<input
						className='mt-1 w-full p-2 border rounded'
						value={phone}
						onChange={(e) => setPhone(e.target.value)}
					/>
				</label>
				<label className='block'>
					<span className='text-sm'>Category</span>
					<select
						className='mt-1 w-full p-2 border rounded'
						value={category}
						onChange={(e) => setCategory(e.target.value)}
					>
						{categories.map((c) => (
							<option key={c} value={c}>
								{c}
							</option>
						))}
					</select>
				</label>
			</div>
			<label className='block mt-3'>
				<span className='text-sm'>Message</span>
				<textarea
					className='mt-1 w-full p-2 border rounded'
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					required
				/>
			</label>
			<div className='mt-4 flex items-center gap-3'>
				<button
					type='submit'
					disabled={loading}
					className='bg-terracotta text-white px-4 py-2 rounded'
				>
					{loading ? "Sending..." : "Send Message"}
				</button>
				<a
					href={N8N_FORM_URL}
					target='_blank'
					rel='noreferrer'
					className='inline-block ml-2 border px-3 py-2 rounded text-sm'
				>
					Use Hosted Form
				</a>
				{status && (
					<div className='text-sm'>
						{status === "success"
							? "Thanks for reaching out! We've received your message."
							: status}
					</div>
				)}
			</div>
		</form>
	);
}
