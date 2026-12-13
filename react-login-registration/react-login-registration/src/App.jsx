import { useState } from 'react'

const emptyForm = { name: '', email: '', password: '', confirmPassword: '' }

export default function App() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('success')
  const [showPassword, setShowPassword] = useState(false)

  const isRegister = mode === 'register'

  function handleChange(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setMessage('')
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    setForm(emptyForm)
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (isRegister && form.name.trim().length < 2) {
      return showError('Please enter your name (at least 2 characters).')
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return showError('Please enter a valid email address.')
    }
    if (form.password.length < 8) {
      return showError('Your password must contain at least 8 characters.')
    }
    if (isRegister && form.password !== form.confirmPassword) {
      return showError('The passwords do not match.')
    }

    setMessageType('success')
    setMessage(
      isRegister
        ? 'Your form is valid! This demo does not create a real account.'
        : 'Your form is valid! This demo does not connect to an authentication server.'
    )
  }

  function showError(text) {
    setMessageType('error')
    setMessage(text)
  }

  return (
    <main className="page">
      <section className="card">
        <div className="brand-mark">A</div>
        <p className="eyebrow">WELCOME</p>
        <h1>{isRegister ? 'Create an account' : 'Welcome back'}</h1>
        <p className="subtitle">
          {isRegister ? 'Create your profile to get started.' : 'Enter your details to access your account.'}
        </p>

        <div className="tabs" role="tablist" aria-label="Account form">
          <button className={mode === 'login' ? 'tab active' : 'tab'} onClick={() => switchMode('login')} type="button">Log in</button>
          <button className={mode === 'register' ? 'tab active' : 'tab'} onClick={() => switchMode('register')} type="button">Register</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <label>
              Full name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" autoComplete="name" />
            </label>
          )}
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" />
          </label>
          <label>
            Password
            <div className="password-wrap">
              <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder="At least 8 characters" autoComplete={isRegister ? 'new-password' : 'current-password'} />
              <button className="show-button" type="button" onClick={() => setShowPassword(value => !value)}>{showPassword ? 'Hide' : 'Show'}</button>
            </div>
          </label>
          {isRegister && (
            <label>
              Confirm password
              <input name="confirmPassword" type={showPassword ? 'text' : 'password'} value={form.confirmPassword} onChange={handleChange} placeholder="Repeat your password" autoComplete="new-password" />
            </label>
          )}
          <button className="submit-button" type="submit">{isRegister ? 'Create account' : 'Log in'}</button>
        </form>

        {message && <p className={`message ${messageType}`} role="status">{message}</p>}
        <p className="footnote">A front-end learning project built with React.</p>
      </section>
    </main>
  )
}
