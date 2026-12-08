import React from 'react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import '../App.css'

export default function Navbar() {
	const { state } = useAppContext()
	const userName = state.user ? state.user.fullName : null

	return (
		<header className="navbar">
			<div className="navbar-container">
				<Link to="/" className="navbar-logo">
					Richfield Connect
				</Link>
				<nav className="navbar-nav">
					<Link className="nav-link" to="/">Home</Link>
					<Link className="nav-link" to="/about">About</Link>
					<Link className="nav-link" to="/feed">Feed</Link>
				</nav>
				<div className="navbar-auth">
					{userName ? (
						<Link className="nav-link nav-link-auth" to="/profile">
							<span className="nav-link-icon">👤</span>
							{userName}
						</Link>
					) : (
						<Link className="nav-link nav-link-primary" to="/signup">
							Register
						</Link>
					)}
				</div>
			</div>
		</header>
	)
}
