import { useState } from 'react'
import './App.css'

function LoginPage() {
  const [mode, setMode] = useState('signin')
  const [isHome, setIsHome] = useState(false)

  if (isHome) {
    return (
      <main className="home-page">
        <nav className="home-nav">
          <span className="home-label">Home</span>
          <button className="signout-button" onClick={() => setIsHome(false)}>
            Sign out
          </button>
        </nav>
        <section className="welcome-card">
          <span className="welcome-icon">✦</span>
          <p className="welcome-label">YOUR SPACE, YOUR WAY</p>
          <h1>Welcome home.</h1>
          <p>You’re ready to get started.</p>
        </section>
      </main>
    )
  }

  const isRegister = mode === 'register'

  return (
    <main className="auth-page">
      <section className="auth-popup" aria-labelledby="auth-title">
        <div className="auth-tabs" role="tablist" aria-label="Account options">
          <button
            type="button"
            role="tab"
            aria-selected={!isRegister}
            className={!isRegister ? 'selected' : ''}
            onClick={() => setMode('signin')}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isRegister}
            className={isRegister ? 'selected' : ''}
            onClick={() => setMode('register')}
          >
            Register
          </button>
        </div>

        <header className="auth-heading">
          <h1 id="auth-title">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
          <p>{isRegister ? 'A few details and you’re all set.' : 'Sign in to continue.'}</p>
        </header>

        <form
          className="auth-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            setIsHome(true)
          }}
        >
          {isRegister && (
            <label>
              <span>Name</span>
              <input type="text" name="name" placeholder="Your name" autoComplete="name" />
            </label>
          )}
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="At least 8 characters"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
            />
          </label>
          {!isRegister && (
            <div className="form-options">
              <label className="remember-option">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button type="button" className="forgot-button">Forgot password?</button>
            </div>
          )}
          <button className="submit-button" type="submit">
            {isRegister ? 'Create account' : 'Sign in'}
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="switch-mode">
          {isRegister ? 'Already have an account?' : 'New here?'}
          <button type="button" onClick={() => setMode(isRegister ? 'signin' : 'register')}>
            {isRegister ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
