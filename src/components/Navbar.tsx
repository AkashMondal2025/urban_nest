import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingCart, Menu } from "lucide-react";
import { N8N_CHAT_URL, N8N_FORM_URL } from "../config";

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 30);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header
			className={`fixed w-full z-40 transition-colors ${scrolled ? "bg-white/95 shadow-sm" : "bg-transparent"}`}
		>
			<div className='container flex items-center justify-between py-4'>
				<div className='flex items-center gap-4'>
					<Link to='/' className='text-xl font-semibold' aria-label='UrbanNest Home'>
						UrbanNest
					</Link>
					<nav className='hidden md:flex gap-6 ml-8'>
						<NavLink
							to='/'
							className={({ isActive }) =>
								isActive ? "text-terracotta" : "opacity-90"
							}
						>
							Home
						</NavLink>
						<NavLink
							to='/shop'
							className={({ isActive }) =>
								isActive ? "text-terracotta" : "opacity-90"
							}
						>
							Shop
						</NavLink>
						<NavLink
							to='/about'
							className={({ isActive }) =>
								isActive ? "text-terracotta" : "opacity-90"
							}
						>
							About
						</NavLink>
						<NavLink
							to='/#why'
							className={({ isActive }) =>
								isActive ? "text-terracotta" : "opacity-90"
							}
						>
							Why Us
						</NavLink>
						<NavLink
							to='/contact'
							className={({ isActive }) =>
								isActive ? "text-terracotta" : "opacity-90"
							}
						>
							Contact
						</NavLink>
					</nav>
				</div>
				<div className='flex items-center gap-4'>
					<button aria-label='Search' className='p-2 rounded-md hover:bg-slate-100'>
						<Search size={18} />
					</button>
					<button aria-label='Cart' className='p-2 rounded-md hover:bg-slate-100'>
						<ShoppingCart size={18} />
					</button>
					<button
						onClick={() => window.open(N8N_CHAT_URL, "_blank")}
						className='hidden md:inline-block bg-terracotta text-white px-4 py-2 rounded-md'
					>
						Ask Us
					</button>
					<button
						className='md:hidden p-2'
						onClick={() => setOpen((v) => !v)}
						aria-label='Menu'
					>
						<Menu />
					</button>
				</div>
			</div>

			{open && (
				<div className='md:hidden bg-white w-full shadow-md'>
					<div className='flex flex-col p-4 gap-3'>
						<NavLink to='/'>Home</NavLink>
						<NavLink to='/shop'>Shop</NavLink>
						<NavLink to='/about'>About</NavLink>
						<NavLink to='/contact'>Contact</NavLink>
					</div>
				</div>
			)}
		</header>
	);
}
