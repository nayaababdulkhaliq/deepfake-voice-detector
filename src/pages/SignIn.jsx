import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { authErrorMessage } from '../utils/authErrors'

export default function SignIn() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await signIn(email.trim(), password)
    } catch (err) {
      setError(authErrorMessage(err))
      setBusy(false)
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div>
        <h1>Welcome back</h1>
        <p className="sub">Sign in to your account.</p>
      </div>
      <label className="fld">
        Email
        <input className="in" type="email" autoComplete="email" required
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="fld">
        Password
        <input className="in" type="password" autoComplete="current-password" required
          value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error && <p className="err" role="alert">{error}</p>}
      <div style={{ textAlign: 'right' }}>
        <Link className="lk" to="/forgot-password">Forgot password?</Link>
      </div>
      <button className="btn" type="submit" disabled={busy}>
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
      <p className="ctr">New here? <Link className="lk" to="/signup">Create an account</Link></p>
    </form>
  )
}