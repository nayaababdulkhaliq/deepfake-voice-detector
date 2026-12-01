import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { authErrorMessage } from '../utils/authErrors'

export default function ForgotPassword() {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSent(false)
    setBusy(true)
    try {
      await resetPassword(email.trim())
      setSent(true)
    } catch (err) {
      setError(authErrorMessage(err))
    }
    setBusy(false)
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div>
        <h1>Reset password</h1>
        <p className="sub">Enter your email and we will send a reset link.</p>
      </div>
      <label className="fld">
        Email
        <input className="in" type="email" autoComplete="email" required
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      {error && <p className="err" role="alert">{error}</p>}
      {sent && (
        <p className="ok" role="status">
          If an account exists for this email, a reset link has been sent. Check your spam folder too.
        </p>
      )}
      <button className="btn" type="submit" disabled={busy}>
        {busy ? 'Sending…' : 'Send reset link'}
      </button>
      <p className="ctr"><Link className="lk" to="/signin">Back to sign in</Link></p>
    </form>
  )
}