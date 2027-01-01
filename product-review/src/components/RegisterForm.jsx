import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function RegisterForm({ onRegister, onSwitch }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [agreed, setAgreed] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!agreed) {
            setError('You must agree to the terms and conditions')
            return
        }
        const response = await fetch(`${API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        })
        const data = await response.json()
        if (!response.ok) {
            setError(data.error || 'Registration failed')
            return
        }
        sessionStorage.setItem('authToken', data.token)
        onRegister(data.user)
    }

    return (
        <div className="login-container">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <label className="checkbox-row">
                    <input type="checkbox" checked={agreed} 
                    onChange={(e) => setAgreed(e.target.checked)} />
                    I agree to the Terms and Conditions
                </label>

                {error && <p className="error">{error}</p>}
                
                <button type="submit">Register</button>
            </form>

            <p className="switch-link">
                Already have an account? {''}
                <button type="button" onClick={onSwitch}>
                    Back to Login
                </button>
            </p>
        </div>
    )
}

export default RegisterForm