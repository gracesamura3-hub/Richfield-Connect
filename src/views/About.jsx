import React from 'react'
import '../App.css'

export default function About() {
	return (
		<div className="about-page">
			<div className="about-content">
				<section className="about-section">
					<h2>About Richfield Connect</h2>
					<p style={{ color: '#555', lineHeight: 1.6 }}>
						Richfield Connect is an institutional platform designed to promote professional and academic engagement among students at Richfield Graduate Institute of Technology. Unlike public social media platforms, Richfield Connect is built around institutional values: professionalism, academic integrity, and peer collaboration.
					</p>
					<p style={{ color: '#555', lineHeight: 1.6, marginTop: 16 }}>
						The platform enables students to register and create personal academic profiles, share posts and academic content with the student community, engage with posts through likes and comments, and manage their own content through editing and deletion.
					</p>
				</section>

				<section className="about-section">
					<h3>Community Guidelines</h3>
					<ul>
						<li>Be respectful and professional in all interactions with fellow students</li>
						<li>Share academic and constructive content only</li>
						<li>Do not post offensive or discriminatory material</li>
						<li>Respect intellectual property and always cite sources appropriately</li>
						<li>Protect student privacy and personal data at all times</li>
						<li>Report any inappropriate content or behavior to administrators</li>
					</ul>
				</section>

				<section className="about-section">
					<h3>Contact Information</h3>
					<div className="contact-info">
						<div><strong>Email:</strong> support@richfield.ac.za</div>
						<div><strong>Campus:</strong> Richfield Main Campus, Auckland Park</div>
						<div><strong>Phone:</strong> +27 11 123 4567</div>
					</div>
				</section>
			</div>
		</div>
	)
}
