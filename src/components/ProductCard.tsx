import React from "react";
import type { Product } from "../data/products";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductCard({ product }: { product: Product }) {
	return (
		<motion.article
			whileHover={{ y: -4 }}
			className='bg-white rounded-lg shadow-sm overflow-hidden'
		>
			<Link to={`/product/${product.id}`}>
				<img
					src={product.image}
					alt={product.name}
					className='w-full h-48 object-cover'
				/>
			</Link>
			<div className='p-4'>
				<div className='flex items-start justify-between'>
					<div>
						<h4 className='font-medium'>{product.name}</h4>
						<p className='text-sm text-neutral-600'>{product.category}</p>
					</div>
					<button aria-label='Add to wishlist' className='p-1'>
						<Heart size={18} />
					</button>
				</div>
				<p className='mt-2 text-sm text-neutral-700'>{product.description}</p>
				<div className='mt-4 flex items-center justify-between'>
					<div>
						<div className='text-lg font-semibold'>₹{product.price}</div>
						{product.oldPrice && (
							<div className='text-sm text-neutral-400 line-through'>
								₹{product.oldPrice}
							</div>
						)}
					</div>
					<Link to={`/product/${product.id}`} className='text-terracotta'>
						View
					</Link>
				</div>
			</div>
		</motion.article>
	);
}
