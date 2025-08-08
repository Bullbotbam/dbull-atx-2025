import React from 'react';

const ContactForm = () => {
	return (
		<div className="max-w-2xl mx-auto px-4 py-8">
			<h2 className="text-3xl font-bold mb-6 text-gray-800">Contact Me</h2>
			<form className="space-y-4">
				<div>
					<label className="block text-sm font-medium text-gray-700">Name</label>
					<input
						type="text"
						className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700">Email</label>
					<input
						type="email"
						className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700">Message</label>
					<textarea
						rows="4"
						className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
					></textarea>
				</div>
				<button
					type="submit"
					className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
				>
					Send
				</button>
			</form>
		</div>
	);
};

export default ContactForm;
