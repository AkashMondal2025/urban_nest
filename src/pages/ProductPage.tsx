import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { products } from "../data/products";
import { CartContext } from "../context/CartContext";

export default function ProductPage() {
	const { id } = useParams();
	const product = products.find((p) => p.id === id);
	const cart = useContext(CartContext);
	if (!product)
		return (
			<div>
				<Navbar />
				<main className='pt-24 container'>Product not found</main>
				<Footer />
			</div>
		);

	return (
		<div>
			<Navbar />
			<main className='pt-24 container grid md:grid-cols-2 gap-6'>
				<div>
					<img
						src={product.image}
						alt={product.name}
						className='w-full h-96 object-cover rounded-lg'
					/>
				</div>
				<div>
					<h1 className='text-2xl font-semibold'>{product.name}</h1>
					<div className='mt-2 text-lg font-bold'>₹{product.price}</div>
					<div className='mt-2 text-sm text-neutral-600'>
						{product.category} • {product.rating} ★
					</div>
					<p className='mt-4 text-neutral-700'>{product.description}</p>
					<div className='mt-6 flex items-center gap-3'>
						<button
							onClick={() => cart?.add(product, 1)}
							className='bg-terracotta text-white px-4 py-2 rounded'
						>
							Add to Cart
						</button>
						<button className='border px-4 py-2 rounded'>Wishlist</button>
					</div>
				</div>
			</main>
			<Footer />
		</div>
	);
}
