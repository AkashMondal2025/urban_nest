import React, { createContext, useEffect, useState } from "react";
import type { Product } from "../data/products";

type CartItem = { product: Product; qty: number };

type CartContextValue = {
	items: CartItem[];
	add: (p: Product, q?: number) => void;
	remove: (id: string) => void;
	setQty: (id: string, qty: number) => void;
	clear: () => void;
};

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [items, setItems] = useState<CartItem[]>(() => {
		try {
			const raw = localStorage.getItem("urbannest_cart");
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	});

	useEffect(() => {
		localStorage.setItem("urbannest_cart", JSON.stringify(items));
	}, [items]);

	const add = (product: Product, q = 1) => {
		setItems((prev) => {
			const found = prev.find((i) => i.product.id === product.id);
			if (found)
				return prev.map((i) =>
					i.product.id === product.id ? { ...i, qty: i.qty + q } : i,
				);
			return [...prev, { product, qty: q }];
		});
	};

	const remove = (id: string) => setItems((p) => p.filter((i) => i.product.id !== id));

	const setQty = (id: string, qty: number) => {
		if (qty <= 0) return remove(id);
		setItems((p) => p.map((i) => (i.product.id === id ? { ...i, qty } : i)));
	};

	const clear = () => setItems([]);

	return (
		<CartContext.Provider value={{ items, add, remove, setQty, clear }}>
			{children}
		</CartContext.Provider>
	);
};
