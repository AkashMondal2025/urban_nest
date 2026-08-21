import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";
import Footer from "../components/Footer";
import ChatbotWidget from "../components/ChatbotWidget";
import QueryForm from "../components/QueryForm";

export default function Home() {
	const featured = products.slice(0, 8);
	return (
		<div>
			<Navbar />
			<main className='pt-6'>
				<Hero />
				<CategorySection />
				<section className='container py-12'>
					<h2 className='text-2xl font-semibold'>Featured Products</h2>
					<div className='mt-6'>
						<ProductGrid items={featured} />
					</div>
				</section>
				<section className='container py-12'>
					<h2 className='text-2xl font-semibold'>Why Choose Us</h2>
					<div id='why' className='mt-6 grid grid-cols-1 md:grid-cols-4 gap-4'>
						<div className='bg-white p-4 rounded shadow-sm'>Quality Products</div>
						<div className='bg-white p-4 rounded shadow-sm'>
							Affordable Prices
						</div>
						<div className='bg-white p-4 rounded shadow-sm'>
							Personalized Service
						</div>
						<div className='bg-white p-4 rounded shadow-sm'>
							Fast Customer Support
						</div>
					</div>
				</section>
				<section className='container py-12'>
					<h2 className='text-2xl font-semibold'>Testimonials</h2>
					<div className='mt-6 grid grid-cols-1 md:grid-cols-3 gap-4'>
						<div className='bg-white p-4 rounded shadow-sm'>
							“UrbanNest has become my favourite place for small gifts.” —
							Sahana
						</div>
						<div className='bg-white p-4 rounded shadow-sm'>
							“Lovely products and friendly service.” — Arjun
						</div>
						<div className='bg-white p-4 rounded shadow-sm'>
							“I love their stationery selection.” — Leela
						</div>
					</div>
				</section>

				<section className='container py-12'>
					<QueryForm />
				</section>
			</main>
			<Footer />
			<ChatbotWidget />
		</div>
	);
}
