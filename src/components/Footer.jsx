import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

export default function Footer() {
	return (
		<footer style={{ background: '#f5f5f5', padding: '24px 20px', marginTop: 'auto' }}>
			<div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
				<div>
					<strong style={{ color: '#003087' }}>Richfield Graduate Institute of Technology</strong>
					<div style={{ color: '#555', marginTop: 4 }}>Academic social engagement platform</div>
				</div>
				<div style={{ display: 'flex', gap: 16 }}>
					<Link to="/" style={{ color: '#555', textDecoration: 'none' }}>Home</Link>
					<Link to="/about" style={{ color: '#555', textDecoration: 'none' }}>About</Link>
					<Link to="/signup" style={{ color: '#555', textDecoration: 'none' }}>Register</Link>
				</div>
			</div>
		</footer>
	)
}
