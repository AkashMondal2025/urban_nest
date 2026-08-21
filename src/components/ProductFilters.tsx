import React, { useMemo, useState } from "react";
import type { Product } from "../data/products";

export default function ProductFilters({
	items,
	onChange,
}: {
	items: Product[];
	onChange: (v: {
		query: string;
		category: string;
		sort: string;
		min: number;
		max: number;
	}) => void;
}) {
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("");
	const [sort, setSort] = useState("");
	const [min, setMin] = useState("");
	const [max, setMax] = useState("");

	const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

	const apply = () =>
		onChange({ query, category, sort, min: Number(min) || 0, max: Number(max) || Infinity });
	const clear = () => {
		setQuery("");
		setCategory("");
		setSort("");
		setMin("");
		setMax("");
		onChange({ query: "", category: "", sort: "", min: 0, max: Infinity });
	};

	return (
		<aside className='p-4 bg-white rounded-md shadow-sm'>
			<div>
				<label className='block text-sm'>Search</label>
				<input
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					className='mt-1 w-full p-2 border rounded'
					placeholder='Search products'
				/>
			</div>
			<div className='mt-3'>
				<label className='block text-sm'>Category</label>
				<select
					value={category}
					onChange={(e) => setCategory(e.target.value)}
					className='mt-1 w-full p-2 border rounded'
				>
					<option value=''>All</option>
					{categories.map((c) => (
						<option key={c} value={c}>
							{c}
						</option>
					))}
				</select>
			</div>
			<div className='mt-3 grid grid-cols-2 gap-2'>
				<input
					value={min}
					onChange={(e) => setMin(e.target.value)}
					placeholder='Min'
					className='p-2 border rounded'
				/>
				<input
					value={max}
					onChange={(e) => setMax(e.target.value)}
					placeholder='Max'
					className='p-2 border rounded'
				/>
			</div>
			<div className='mt-3'>
				<label className='block text-sm'>Sort</label>
				<select
					value={sort}
					onChange={(e) => setSort(e.target.value)}
					className='mt-1 w-full p-2 border rounded'
				>
					<option value=''>Recommended</option>
					<option value='price-asc'>Price: Low &uarr;</option>
					<option value='price-desc'>Price: High &darr;</option>
					<option value='pop'>Popularity</option>
				</select>
			</div>
			<div className='mt-4 flex gap-2'>
				<button onClick={apply} className='flex-1 bg-terracotta text-white p-2 rounded'>
					Apply
				</button>
				<button onClick={clear} className='flex-1 border p-2 rounded'>
					Clear
				</button>
			</div>
		</aside>
	);
}
