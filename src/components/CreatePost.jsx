import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import '../App.css'

export default function CreatePost() {
	const { state, dispatch, ACTIONS } = useAppContext()
	const [text, setText] = useState('')
	const [error, setError] = useState('')

	function handleSubmit(e) {
		e.preventDefault()
		if (!text.trim()) {
			setError('Post cannot be empty')
			return
		}
		const post = {
			id: Date.now().toString(),
			username: state.user ? state.user.fullName : 'Anonymous',
			timestamp: new Date().toLocaleString(),
			content: text.trim(),
			likes: 0,
			liked: false
		}
		dispatch({ type: ACTIONS.ADD_POST, payload: post })
		setText('')
		setError('')
	}

	return (
		<form onSubmit={handleSubmit} className="post-form">
			<textarea
				value={text}
				onChange={(e) => setText(e.target.value)}
				placeholder="What's on your mind? Share a thought with the community..."
			/>
			{error && <div className="error-message">{error}</div>}
			<div className="post-form-actions">
				<button className="primary-btn" type="submit">Post</button>
			</div>
		</form>
	)
}
