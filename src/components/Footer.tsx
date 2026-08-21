import React from "react";

export default function Footer() {
	return (
		<footer className='mt-12 bg-white border-t'>
			<div className='container py-8 grid grid-cols-1 md:grid-cols-3 gap-6'>
				<div>
					<h4 className='font-semibold'>UrbanNest</h4>
					<p className='text-sm text-neutral-600 mt-2'>
						Little Things. Beautiful Living.
					</p>
				</div>
				<div>
					<h5 className='font-semibold'>Quick Links</h5>
					<ul className='mt-2 text-sm text-neutral-600'>
						<li>Shop</li>
						<li>About</li>
						<li>Contact</li>
					</ul>
				</div>
				<div>
					<h5 className='font-semibold'>Contact</h5>
					<p className='text-sm text-neutral-600 mt-2'>
						Main Market, Kolkata, West Bengal
					</p>
					<p className='text-sm text-neutral-600'>hello@urbannest.example</p>
				</div>
			</div>
			<div className='border-t bg-white/50 py-4 text-center text-sm'>
				© {new Date().getFullYear()} UrbanNest Lifestyle Store • Privacy • Terms
			</div>
		</footer>
	);
}
