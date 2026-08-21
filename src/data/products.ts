export type Product = {
	id: string;
	name: string;
	category: string;
	description: string;
	price: number;
	oldPrice?: number;
	discount?: number;
	rating: number;
	reviews: number;
	image: string;
	featured?: boolean;
	stock: number;
};

export const products: Product[] = [
	{
		id: "p1",
		name: "Ceramic Aroma Vase",
		category: "Home Décor",
		description: "A subtle ceramic vase that doubles as an aroma diffuser for small spaces.",
		price: 699,
		oldPrice: 899,
		discount: 22,
		rating: 4.6,
		reviews: 154,
		image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1",
		featured: true,
		stock: 12,
	},
	{
		id: "p2",
		name: "Minimal Desk Organizer",
		category: "Stationery",
		description: "Keep your desk tidy with this minimal bamboo organizer.",
		price: 499,
		rating: 4.4,
		reviews: 87,
		image: "https://images.unsplash.com/photo-1588062784139-3bba1a6a6b6c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=2",
		stock: 25,
	},
	{
		id: "p3",
		name: "Handcrafted Table Lamp",
		category: "Home Décor",
		description: "Warm light wooden lamp to create cozy corners at home.",
		price: 1299,
		discount: 10,
		rating: 4.8,
		reviews: 201,
		image: "https://images.unsplash.com/photo-1505691723518-36a0f9aab0b8?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3",
		stock: 6,
	},
	{
		id: "p4",
		name: "Botanical Notebook",
		category: "Stationery",
		description: "Hardcover notebook with botanical prints and recycled paper.",
		price: 299,
		rating: 4.2,
		reviews: 44,
		image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=4",
		stock: 80,
	},
	{
		id: "p5",
		name: "Scented Candle",
		category: "Gifts",
		description: "Soy wax candle with subtle jasmine and spice notes.",
		price: 399,
		rating: 4.5,
		reviews: 120,
		image: "https://images.unsplash.com/photo-1508176315601-5d66b9a1d22b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=5",
		stock: 40,
	},
	{
		id: "p6",
		name: "Wooden Photo Frame",
		category: "Home Décor",
		description: "Hand-finished wooden frame for cherished memories.",
		price: 349,
		rating: 4.1,
		reviews: 31,
		image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=6",
		stock: 15,
	},
	{
		id: "p7",
		name: "Ceramic Coffee Mug",
		category: "Lifestyle Accessories",
		description: "A handcrafted mug with a comfortable handle and matte finish.",
		price: 299,
		rating: 4.3,
		reviews: 78,
		image: "https://images.unsplash.com/photo-1505575974430-8f4e3f7f9a3b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7",
		stock: 60,
	},
	{
		id: "p8",
		name: "Woven Storage Basket",
		category: "Household Essentials",
		description: "Natural fiber basket for storage and styling.",
		price: 899,
		oldPrice: 999,
		discount: 10,
		rating: 4.7,
		reviews: 66,
		image: "https://images.unsplash.com/photo-1549187774-b4e9a58b0d62?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8",
		stock: 18,
	},
	{
		id: "p9",
		name: "Premium Gift Box",
		category: "Gifts",
		description: "Curated gift box with wrapping and small surprise items.",
		price: 1299,
		rating: 4.6,
		reviews: 45,
		image: "https://images.unsplash.com/photo-1541542684-2a4d3f6b3f6c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9",
		stock: 10,
	},
	{
		id: "p10",
		name: "Travel Organizer",
		category: "Lifestyle Accessories",
		description: "Compact travel pouch to keep essentials organized.",
		price: 499,
		rating: 4.0,
		reviews: 20,
		image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=10",
		stock: 30,
	},
];
