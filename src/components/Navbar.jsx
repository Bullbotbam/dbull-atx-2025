import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
	const location = useLocation();
	const isHome = location.pathname === '/';

	return (
		<nav
			className={`${
				isHome ? 'absolute top-0 left-0 right-0' : 'relative'
			} z-20 bg-black bg-opacity-60 text-white py-4 shadow-md`}
		>
			<div className="container mx-auto flex justify-between items-center px-4">
				<Link to="/" className="text-2xl font-bold">
					dBull
				</Link>
				<div className="space-x-6">
					<Link to="/about" className="hover:underline">
						About
					</Link>
					<Link to="/projects" className="hover:underline">
						Projects
					</Link>
					<Link to="/merch" className="hover:underline">
						Merch
					</Link>
					<Link to="/contact" className="hover:underline">
						Contact
					</Link>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
