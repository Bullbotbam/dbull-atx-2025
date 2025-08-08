import React from 'react';
import coverImage from '../assets/dbull_atx_logo_12_23.png';

const Home = () => {
	return (
		<div className="relative h-screen w-full bg-black">
			<img
				src={coverImage}
				alt="Background"
				className="absolute inset-0 w-full h-full object-cover opacity-60"
			/>

			<div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
				<h1 className="text-5xl font-bold mb-4">Welcome to dBull's World</h1>
				<p className="text-xl max-w-2xl">
					Creative thinker. Critical listener. Lifelong learner.
				</p>
			</div>
		</div>
	);
};

export default Home;
