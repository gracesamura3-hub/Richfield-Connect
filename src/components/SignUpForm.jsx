import React, { useState } from 'react'
import ProfilePreview from './ProfilePreview'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import '../App.css'

const CAMPUSES = ['Auckland Park', 'Braamfontein', 'Sandton', 'Cape Town']
const INTERESTS = ['Programming', 'Design', 'Data Science', 'Networking', 'Cybersecurity']

export default function SignUpForm() {
	const { dispatch, ACTIONS } = useAppContext()
	const navigate = useNavigate()

	const [form, setForm] = useState({
		fullName: '',
		studentNumber: '',
		campus: '',
		email: '',
		password: '',
		confirmPassword: '',
		interests: [],
		bio: '',
		terms: false
	})

	const [errors, setErrors] = useState({})

	function validateField(name, value) {
		let msg = ''
		if (name === 'fullName' && !value.trim()) msg = 'Full name is required.'
		if (name === 'studentNumber') {
			if (!/^[0-9]+$/.test(value)) msg = 'Student number must be numeric.'
			else if (value.length < 6) msg = 'Student number must be at least 6 digits.'
		}
		if (name === 'campus' && !value) msg = 'Select a campus.'
		if (name === 'email') {
			if (!value.includes('@') || !/\.[a-z]{2,}$/i.test(value)) msg = 'Enter a valid email.'
		}
		if (name === 'password') {
			if (value.length < 8) msg = 'Password must be at least 8 characters.'
		}
		if (name === 'confirmPassword') {
			if (value !== form.password) msg = 'Passwords must match.'
		}
		if (name === 'interests') {
			if (value.length === 0) msg = 'Select at least one interest.'
		}
		if (name === 'bio') {
			if (value.trim().length < 20) msg = 'Bio must be at least 20 characters.'
		}
		if (name === 'terms') {
			if (!value) msg = 'You must accept the terms.'
		}
		setErrors((e) => ({ ...e, [name]: msg }))
		return msg === ''
	}

	function handleBlur(e) {
		const { name, value, type } = e.target
		const v = type === 'checkbox' ? e.target.checked : value
		validateField(name, v)
	}

	function handleChange(e) {
		const { name, value, type, checked } = e.target
		if (name === 'interests') {
			const next = form.interests.includes(value)
				? form.interests.filter((i) => i !== value)
				: [...form.interests, value]
			setForm((f) => ({ ...f, interests: next }))
			// update validation
			setErrors((err) => ({ ...err, interests: next.length ? '' : 'Select at least one interest.' }))
			return
		}
		const v = type === 'checkbox' ? checked : value
		setForm((f) => ({ ...f, [name]: v }))
	}

	function validateAll() {
		const fields = ['fullName', 'studentNumber', 'campus', 'email', 'password', 'confirmPassword', 'interests', 'bio', 'terms']
		let ok = true
		fields.forEach((f) => {
			const pass = validateField(f, form[f])
			if (!pass) ok = false
		})
		return ok
	}

	function handleSubmit(e) {
		e.preventDefault()
		if (!validateAll()) return
		const profile = {
			fullName: form.fullName,
			studentNumber: form.studentNumber,
			campus: form.campus,
			email: form.email,
			interests: form.interests,
			bio: form.bio
		}
		dispatch({ type: ACTIONS.REGISTER_USER, payload: profile })
		navigate('/profile')
	}

	return (
		<div className="signup-page">
			<div className="signup-layout">
				<form onSubmit={handleSubmit} className="signup-form form-container" noValidate>
					<h2>Create Your Profile</h2>
					<div className="form-group">
						<label>Full Name</label>
						<input name="fullName" value={form.fullName} onBlur={handleBlur} onChange={handleChange} />
						{errors.fullName && <div className="error-message">{errors.fullName}</div>}
					</div>

					<div className="form-group">
						<label>Student Number</label>
						<input name="studentNumber" value={form.studentNumber} onBlur={handleBlur} onChange={handleChange} />
						{errors.studentNumber && <div className="error-message">{errors.studentNumber}</div>}
					</div>

					<div className="form-group">
						<label>Campus</label>
						<select name="campus" value={form.campus} onBlur={handleBlur} onChange={handleChange}>
							<option value="">-- Select campus --</option>
							{CAMPUSES.map((c) => (
								<option key={c} value={c}>{c}</option>
							))}
						</select>
						{errors.campus && <div className="error-message">{errors.campus}</div>}
					</div>

					<div className="form-group">
						<label>Email Address</label>
						<input type="email" name="email" value={form.email} onBlur={handleBlur} onChange={handleChange} />
						{errors.email && <div className="error-message">{errors.email}</div>}
					</div>

					<div className="form-group">
						<label>Password</label>
						<input type="password" name="password" value={form.password} onBlur={handleBlur} onChange={handleChange} />
						{errors.password && <div className="error-message">{errors.password}</div>}
					</div>

					<div className="form-group">
						<label>Confirm Password</label>
						<input type="password" name="confirmPassword" value={form.confirmPassword} onBlur={handleBlur} onChange={handleChange} />
						{errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
					</div>

					<div className="form-group">
						<label>Interests (select at least one)</label>
						<div className="interests-group">
							{INTERESTS.map((it) => (
								<label key={it}>
									<input type="checkbox" name="interests" value={it} checked={form.interests.includes(it)} onChange={handleChange} /> {it}
								</label>
							))}
						</div>
						{errors.interests && <div className="error-message">{errors.interests}</div>}
					</div>

					<div className="form-group">
						<label>Short Bio (minimum 20 characters)</label>
						<textarea name="bio" value={form.bio} onBlur={handleBlur} onChange={handleChange} />
						{errors.bio && <div className="error-message">{errors.bio}</div>}
					</div>

					<div className="form-group">
						<label>
							<input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} onBlur={handleBlur} /> I accept the terms and conditions
						</label>
						{errors.terms && <div className="error-message">{errors.terms}</div>}
					</div>

					<div style={{ marginTop: 24 }}>
						<button className="primary-btn" type="submit">Register</button>
					</div>
				</form>

				<aside className="signup-preview">
					<ProfilePreview fullName={form.fullName} bio={form.bio} campus={form.campus} interests={form.interests} />
				</aside>
			</div>
		</div>
	)
}

