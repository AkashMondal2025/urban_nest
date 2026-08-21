const colors = {
	charcoal: "#111111",
	cream: "#F8F4EE",
	terracotta: "#C76B4A",
	beige: "#EDE6DB",
	sage: "#9AA89F",
	brown: "#6F4E37",
};

module.exports = {
	content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
	theme: {
		extend: {
			colors,
			fontFamily: {
				sans: ["Inter", "ui-sans-serif", "system-ui"],
			},
		},
	},
	plugins: [],
};
