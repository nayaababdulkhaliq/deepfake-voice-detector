import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { authErrorMessage } from '../utils/authErrors'

export default function SignUp() {
  const { signUp } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setBusy(true)
    try {
      await signUp(name.trim(), email.trim(), password)
    } catch (err) {
      setError(authErrorMessage(err))
      setBusy(false)
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div>
        <h1>Create account</h1>
        <p className="sub">Sign up to start analyzing audio.</p>
      </div>
      <label className="fld">
        Full name
        <input className="in" type="text" autoComplete="name" required
          value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="fld">
        Email
        <input className="in" type="email" autoComplete="email" required
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="fld">
        Password
        <input className="in" type="password" autoComplete="new-password" required
          value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <label className="fld">
        Confirm password
        <input className="in" type="password" autoComplete="new-password" required
          value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      </label>
      <label className="chk">
        <input type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        I agree to the Terms and Privacy Policy
      </label>
      {error && <p className="err" role="alert">{error}</p>}
      <button className="btn" type="submit" disabled={busy}>
        {busy ? 'Creating account…' : 'Create account'}
      </button>
      <p className="ctr">Already have an account? <Link className="lk" to="/signin">Sign in</Link></p>
    </form>
  )
}