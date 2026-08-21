import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function CartDrawer() {
	const ctx = useContext(CartContext);
	if (!ctx) return null;

	const subtotal = ctx.items.reduce((s, i) => s + i.product.price * i.qty, 0);

	return (
		<aside className='fixed right-4 bottom-4 bg-white rounded-lg shadow-lg p-4 w-80'>
			<h4 className='font-semibold'>Your Basket</h4>
			{ctx.items.length === 0 ? (
				<p className='mt-4'>Your basket is waiting for something beautiful.</p>
			) : (
				<div className='mt-2'>
					{ctx.items.map((i) => (
						<div
							key={i.product.id}
							className='flex items-center justify-between py-2'
						>
							<div>
								<div className='font-medium'>{i.product.name}</div>
								<div className='text-sm text-neutral-500'>
									₹{i.product.price} × {i.qty}
								</div>
							</div>
							<div className='flex items-center gap-2'>
								<button
									onClick={() => ctx.setQty(i.product.id, i.qty - 1)}
									className='px-2'
								>
									-
								</button>
								<div>{i.qty}</div>
								<button
									onClick={() => ctx.setQty(i.product.id, i.qty + 1)}
									className='px-2'
								>
									+
								</button>
							</div>
						</div>
					))}
					<div className='mt-4 flex items-center justify-between font-semibold'>
						Subtotal <span>₹{subtotal}</span>
					</div>
					<div className='mt-3 text-sm text-neutral-600'>
						Online ordering coming soon.
					</div>
				</div>
			)}
		</aside>
	);
}
