import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Merch from './pages/Merch';
import Portfolio from './pages/Portfolio';
import ContactForm from './components/ContactForm';

function App() {
	return (
		<div className="min-h-screen flex flex-col font-sans">
			<Router>
				<Navbar />
				<main className="flex-grow">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/projects" element={<Portfolio />} />
						<Route path="/contact" element={<ContactForm />} />
						<Route path="/merch" element={<Merch />} />
					</Routes>
				</main>
				<footer className="bg-gray-800 text-white py-4">
					<Footer />
				</footer>
			</Router>
		</div>
	);
}

export default App;