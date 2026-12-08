import React from 'react'
import CreatePost from '../components/CreatePost'
import Post from '../components/Post'
import { useAppContext } from '../context/AppContext'
import '../App.css'

export default function Feed() {
	const { state } = useAppContext()

	return (
		<div className="feed-page">
			<div className="feed-container">
				<div className="feed-header">
					<h1>Student Feed</h1>
					<p className="feed-subtitle">Share your thoughts and engage with the community</p>
				</div>
				<CreatePost />

				<div className="feed-posts">
					{state.posts.length === 0 && (
						<div className="feed-empty">
							<div className="feed-empty-icon">💬</div>
							<h3>No posts yet</h3>
							<p>Be the first to share something with the community!</p>
						</div>
					)}
					{state.posts.map((p) => (
						<Post key={p.id} post={p} />
					))}
				</div>
			</div>
		</div>
	)
}
