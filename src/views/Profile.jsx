import React from 'react'
import { useAppContext } from '../context/AppContext'
import { Link } from 'react-router-dom'
import '../App.css'

export default function Profile() {
	const { state } = useAppContext()
	const user = state.user || null

	if (!user) {
		return (
			<div className="profile-page">
				<div className="profile-container profile-empty-state">
					<div className="profile-empty-icon">👤</div>
					<h2>No profile found</h2>
					<p>Please register to create your profile.</p>
					<Link to="/signup" className="primary-btn">Go to Register</Link>
				</div>
			</div>
		)
	}

	const initials = user.fullName ? user.fullName.split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase() : 'RC'

	// Calculate dynamic post count from state
	const userPosts = state.posts.filter(post => post.username === user.fullName)
	const postCount = userPosts.length

	return (
		<div className="profile-page">
			<div className="profile-container">
				<div className="profile-header">
					<div className="profile-avatar-large">{initials}</div>
					<div className="profile-info">
						<h1>{user.fullName}</h1>
						<div className="profile-details">
							<div className="profile-detail-item">
								<span className="detail-label">Student Number</span>
								<span className="detail-value">{user.studentNumber}</span>
							</div>
							<div className="profile-detail-item">
								<span className="detail-label">Campus</span>
								<span className="detail-value">{user.campus}</span>
							</div>
							<div className="profile-detail-item">
								<span className="detail-label">Email</span>
								<span className="detail-value">{user.email}</span>
							</div>
						</div>
						<div className="profile-section">
							<h3>Interests</h3>
							<div className="interest-tags">
								{user.interests.map((i) => <span key={i} className="interest-tag">{i}</span>)}
							</div>
						</div>
						<div className="profile-section">
							<h3>Bio</h3>
							<p className="profile-bio-text">{user.bio}</p>
						</div>
					</div>
				</div>

				<div className="profile-stats">
					<div className="stat-item">
						<div className="stat-number">{postCount}</div>
						<div className="stat-label">Posts</div>
					</div>
					<div className="stat-item">
						<div className="stat-number">0</div>
						<div className="stat-label">Connections</div>
					</div>
					<div className="stat-item">
						<div className="stat-number">0</div>
						<div className="stat-label">Groups</div>
					</div>
				</div>
			</div>
		</div>
	)
}
