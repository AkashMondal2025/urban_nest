import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import QueryForm from "../components/QueryForm";
import { N8N_FORM_URL } from "../config";

export default function Contact() {
	return (
		<div>
			<Navbar />
			<main className='pt-24 container grid md:grid-cols-2 gap-6'>
				<div>
					<h1 className='text-2xl font-semibold'>Contact</h1>
					<p className='mt-2'>UrbanNest Lifestyle Store</p>
					<p className='mt-1'>Main Market, Kolkata, West Bengal</p>
					<p className='mt-1'>Phone: +91 XXXXX XXXXX</p>
					<p className='mt-1'>Email: hello@urbannest.example</p>
					<div className='mt-4'>
						<p className='text-sm text-neutral-600'>
							Prefer a hosted contact form? Use our secure N8N form:
						</p>
						<a
							href={N8N_FORM_URL}
							target='_blank'
							rel='noreferrer'
							className='inline-block mt-2 bg-terracotta text-white px-4 py-2 rounded'
						>
							Open Contact Form
						</a>
					</div>
				</div>
				<div>
					<QueryForm />
					{/* <div className='mt-6'>
						<h4 className='text-sm font-medium'>Or use the hosted form below</h4>
						<div className='mt-2 bg-white rounded shadow-sm overflow-hidden'>
							<iframe
								title='UrbanNest Contact Form'
								src={N8N_FORM_URL}
								className='w-full h-96 border-0'
							/>
						</div>
					</div> */}
				</div>
			</main>
			<Footer />
		</div>
	);
}
