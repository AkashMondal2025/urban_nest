import React from "react";
import { categories } from "../data/categories";
import { motion } from "framer-motion";

export default function CategorySection() {
	return (
		<section className='py-12'>
			<div className='container'>
				<h2 className='text-2xl font-semibold'>Shop by Category</h2>
				<div className='mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
					{categories.map((c, idx) => (
						<motion.article
							key={c.id}
							whileHover={{ scale: 1.02 }}
							className='bg-white rounded-lg overflow-hidden shadow-sm'
						>
							<div className='h-44 overflow-hidden'>
								<img
									src={c.image}
									alt={c.name}
									className='w-full h-full object-cover'
								/>
							</div>
							<div className='p-4'>
								<h3 className='font-semibold'>{c.name}</h3>
								<p className='mt-2 text-sm text-neutral-600'>
									{c.description}
								</p>
								<a
									href='/shop'
									className='inline-block mt-4 text-terracotta'
								>
									Explore →
								</a>
							</div>
						</motion.article>
					))}
				</div>
			</div>
		</section>
	);
}
