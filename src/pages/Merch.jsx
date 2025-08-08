import React from 'react';

const products = [
	{
		name: 'dBull Hat',
		image: '/assets/merch/hat.jpg',
		price: '$25',
	},
	{
		name: 'dBull T-Shirt',
		image: '/assets/merch/shirt.jpg',
		price: '$30',
	},
	{
		name: 'Hoodie',
		image: '/assets/merch/hoodie.jpg',
		price: '$50',
	},
	{
		name: 'French Terry Crew',
		image: '/assets/merch/crew.jpg',
		price: '$60',
	},
	{
		name: 'French Terry Pants',
		image: '/assets/merch/pants.jpg',
		price: '$55',
	},
	{
		name: 'Tote Bag',
		image: '/assets/merch/tote.jpg',
		price: '$20',
	},
	{
		name: 'Backpack',
		image: '/assets/merch/backpack.jpg',
		price: '$45',
	},
];

const Merch = () => {
	return (
		<div className="max-w-7xl mx-auto px-4 py-12">
			<h2 className="text-4xl font-bold text-center mb-10 text-primary">Shop Merch</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
				{products.map((item, idx) => (
					<div
						key={idx}
						className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition"
					>
						<img
							src={item.image}
							alt={item.name}
							className="w-full h-64 object-cover"
						/>
						<div className="p-4 text-center">
							<h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
							<p className="text-gray-600 mt-2">{item.price}</p>
							<button className="mt-4 bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition">
								Add to Cart
							</button>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Merch;
