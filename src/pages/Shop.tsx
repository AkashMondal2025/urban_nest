import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import ProductFilters from "../components/ProductFilters";
import { products as allProducts } from "../data/products";
import Footer from "../components/Footer";

export default function Shop() {
	const [filtered, setFiltered] = useState(allProducts);
	const [meta, setMeta] = useState({ count: allProducts.length });

	const onChange = ({
		query,
		category,
		sort,
		min,
		max,
	}: {
		query: string;
		category: string;
		sort: string;
		min: number;
		max: number;
	}) => {
		let items = allProducts.slice();
		if (query)
			items = items.filter(
				(i) =>
					i.name.toLowerCase().includes(query.toLowerCase()) ||
					i.description.toLowerCase().includes(query.toLowerCase()),
			);
		if (category) items = items.filter((i) => i.category === category);
		items = items.filter((i) => i.price >= min && i.price <= max);
		if (sort === "price-asc") items.sort((a, b) => a.price - b.price);
		if (sort === "price-desc") items.sort((a, b) => b.price - a.price);
		if (sort === "pop") items.sort((a, b) => b.reviews - a.reviews);
		setFiltered(items);
		setMeta({ count: items.length });
	};

	return (
		<div>
			<Navbar />
			<main className='pt-24 container grid grid-cols-1 md:grid-cols-4 gap-6'>
				<div className='md:col-span-1'>
					<ProductFilters items={allProducts} onChange={onChange} />
				</div>
				<div className='md:col-span-3'>
					<div className='flex items-center justify-between mb-4'>
						<h2 className='text-xl font-semibold'>Shop</h2>
						<div className='text-sm text-neutral-600'>
							{meta.count} products found
						</div>
					</div>
					<ProductGrid items={filtered} />
				</div>
			</main>
			<Footer />
		</div>
	);
}
