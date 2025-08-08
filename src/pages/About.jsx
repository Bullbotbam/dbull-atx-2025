import React from 'react';
import coverImage from '../assets/dbull-headshot.jpg';

function About() {
	return (
		<div className="max-w-4xl mx-auto px-4 py-8 text-gray-600">
			<div className="flex justify-center mb-6">
				<img
					className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px]"

					alt="dbull avatar"
					src={coverImage}
				/>
			</div>
			
			<div className="mb-4">
				<h2 className="text-4xl font-bold text-center mb-6">Who is dBull?</h2>

				<p className="text-lg text-justify leading-relaxed">
					My broad knowledge base and critical thinking skills have allowed me to
					be a benefit to every team I have been a part of. To my peers, I have
					been known to offer insightful analysis to challenges they may face. One
					of my best skills is the ability to listen to the needs of my customers.
					It may feel obvious as well that you are obligated to actually pay
					attention to your customers, so that you know what their needs may be.
					<br />
					<br />
					I am a believer in detailed communication and the necessity for team
					collaboration. Which is no replacement for hard work and determination.
					Two more of my notable skills. In my past roles as a manager or director
					I have gained a broad analysis of effective management and team building.
					Through solid research and exploration I persistently quest for new
					techniques or methods to enhance my abilities. I find discovery an
					essential role in business development and enhances preparedness.
					<br />
					<br />
					This is why I consider myself a lifelong learner...
				</p>
			</div>
		</div>
	);
}

export default About;
