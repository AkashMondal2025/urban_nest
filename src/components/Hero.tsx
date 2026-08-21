import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
	return (
		<section className='pt-24'>
			<div className='container grid md:grid-cols-2 gap-8 items-center'>
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<h1 className='text-4xl md:text-5xl font-extrabold'>
						UrbanNest Lifestyle Store
					</h1>
					<p className='mt-2 text-2xl text-neutral-700'>
						"Little Things. Beautiful Living."
					</p>
					<p className='mt-4 text-neutral-600'>
						Thoughtfully selected décor, gifts, stationery and lifestyle
						essentials that bring warmth and personality to everyday living.
					</p>
					<div className='mt-6 flex gap-3'>
						<Link
							to='/shop'
							className='bg-terracotta text-white px-5 py-3 rounded-md'
						>
							Explore Products
						</Link>
						<a
							href='#query'
							className='border border-neutral-300 px-4 py-3 rounded-md'
						>
							Ask Us a Question
						</a>
					</div>
					<p className='mt-4 text-sm text-neutral-600'>
						Curated lifestyle essentials • Local store • Personal service
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, scale: 0.98 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.6 }}
				>
					<div className='rounded-xl overflow-hidden shadow-lg'>
						<img
							alt='UrbanNest products'
							src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1'
							className='w-full h-80 object-cover'
						/>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
