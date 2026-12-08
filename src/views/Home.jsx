import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

export default function Home() {
	return (
		<div className="home-page">
			<section className="hero">
				<h1>Richfield Connect</h1>
				<p>A professional academic space for students to share ideas, build networks, and collaborate</p>
				<Link to="/signup" className="cta-button">Register Now</Link>
			</section>

			<section className="feature-cards">
				<div className="feature-card">
					<h3>Connect with Peers</h3>
					<p>Build meaningful academic relationships with fellow students across all Richfield campuses. Expand your network and collaborate on projects.</p>
				</div>
				<div className="feature-card">
					<h3>Share Academic Ideas</h3>
					<p>Post your thoughts, research findings, and academic insights. Engage in thoughtful discussions with your peers in a professional environment.</p>
				</div>
				<div className="feature-card">
					<h3>Build Your Profile</h3>
					<p>Create a comprehensive academic profile showcasing your interests, campus, and bio. Establish your professional presence within the Richfield community.</p>
				</div>
			</section>
		</div>
	)
}
