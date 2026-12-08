import React from 'react'

export default function ProfilePreview({ fullName, bio, campus, interests }) {
	const initials = fullName ? fullName.split(' ').map((s)=>s[0]).slice(0,2).join('').toUpperCase() : 'RC'
	return (
		<div className="profile-preview">
			<div className="profile-preview-header">
				<div className="profile-preview-avatar">{initials}</div>
				<div>
					<div className="profile-preview-name">{fullName || 'Full Name'}</div>
					<div className="profile-preview-campus">{campus || 'Campus'}</div>
				</div>
			</div>

			<div className="profile-preview-section">
				<h4>Bio</h4>
				<div className="profile-preview-bio">{bio || 'Short bio preview...'}</div>
			</div>

			<div className="profile-preview-section">
				<h4>Interests</h4>
				<div className="interest-tags">
					{interests && interests.length ? interests.map(i => <span key={i} className="interest-tag">{i}</span>) : <span style={{ color: '#777' }}>No interests yet</span>}
				</div>
			</div>
		</div>
	)
}

