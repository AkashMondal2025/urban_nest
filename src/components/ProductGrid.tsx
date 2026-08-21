import React from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

export default function ProductGrid({ items }: { items: Product[] }) {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
			{items.map((p) => (
				<ProductCard key={p.id} product={p} />
			))}
		</div>
	);
}
