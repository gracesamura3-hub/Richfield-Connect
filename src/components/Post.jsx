import React from 'react'
import { useAppContext } from '../context/AppContext'
import '../App.css'

export default function Post({ post }) {
	const { dispatch, ACTIONS } = useAppContext()

	function toggleLike() {
		dispatch({ type: ACTIONS.TOGGLE_LIKE, payload: post.id })
	}

	function handleDelete() {
		if (window.confirm('Delete this post?')) {
			dispatch({ type: ACTIONS.DELETE_POST, payload: post.id })
		}
	}

	return (
		<article className="post">
			<div className="post-header">
				<div className="post-author">
					<strong>{post.username}</strong>
					<div className="post-timestamp">{post.timestamp}</div>
				</div>
				<div className="post-actions">
					<button
						onClick={toggleLike}
						className={`like-button${post.liked ? ' liked' : ''}`}
					>
						Like {post.likes}
					</button>
					<button onClick={handleDelete} className="delete-button">Delete</button>
				</div>
			</div>

			<div className="post-content">{post.content}</div>
		</article>
	)
}
