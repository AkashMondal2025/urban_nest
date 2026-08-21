import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
	return (
		<div>
			<Navbar />
			<main className='pt-24 container'>
				<h1 className='text-3xl font-semibold'>About UrbanNest</h1>
				<p className='mt-4 text-neutral-700'>
					UrbanNest is a neighborhood lifestyle store focused on bringing together
					beautiful, useful and affordable products for everyday living. We curate
					pieces with personality and thoughtful design.
				</p>
			</main>
			<Footer />
		</div>
	);
}
