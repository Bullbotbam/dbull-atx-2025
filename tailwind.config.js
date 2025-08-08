/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
	theme: {
		extend: {
			colors: {
				primary: '#1f2937', // replace with your actual logo color
				'primary-dark': '#111827', // darker version if needed
			},
		},
	},
	plugins: [],
};
