import { useState } from 'react'
import { useAuth } from '../context/useAuth'
import { useTheme } from '../context/useTheme'
import ConfirmDialog from '../components/ConfirmDialog'
import { clearHistory } from '../utils/history'
import { authErrorMessage } from '../utils/authErrors'

function reauthMessage(err) {
  return err?.code === 'auth/invalid-credential'
    ? 'Current password is incorrect.'
    : authErrorMessage(err)
}

function Msg({ m }) {
  if (!m.text) return null
  return (
    <p className={m.type === 'ok' ? 'ok' : 'err'} role={m.type === 'ok' ? 'status' : 'alert'}>
      {m.text}
    </p>
  )
}

export default function Settings() {
  const { user, updateName, changePassword, deleteAccount } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const [name, setName] = useState(user.displayName || '')
  const [nameMsg, setNameMsg] = useState({ type: '', text: '' })
  const [nameBusy, setNameBusy] = useState(false)

  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [pwMsg, setPwMsg] = useState({ type: '', text: '' })
  const [pwBusy, setPwBusy] = useState(false)

  const [historyDialog, setHistoryDialog] = useState(false)
  const [historyMsg, setHistoryMsg] = useState({ type: '', text: '' })

  const [accountDialog, setAccountDialog] = useState(false)
  const [delPassword, setDelPassword] = useState('')
  const [delError, setDelError] = useState('')
  const [delBusy, setDelBusy] = useState(false)

  async function handleName(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setNameMsg({ type: 'err', text: 'Please enter your name.' })
      return
    }
    setNameBusy(true)
    try {
      await updateName(trimmed)
      setNameMsg({ type: 'ok', text: 'Name updated.' })
    } catch (err) {
      setNameMsg({ type: 'err', text: authErrorMessage(err) })
    }
    setNameBusy(false)
  }

  async function handlePassword(e) {
    e.preventDefault()
    setPwMsg({ type: '', text: '' })
    if (next.length < 8) {
      setPwMsg({ type: 'err', text: 'New password must be at least 8 characters.' })
      return
    }
    if (next !== confirm) {
      setPwMsg({ type: 'err', text: 'New passwords do not match.' })
      return
    }
    setPwBusy(true)
    try {
      await changePassword(current, next)
      setCurrent('')
      setNext('')
      setConfirm('')
      setPwMsg({ type: 'ok', text: 'Password updated.' })
    } catch (err) {
      setPwMsg({ type: 'err', text: reauthMessage(err) })
    }
    setPwBusy(false)
  }

  function handleClearHistory() {
    clearHistory(user.uid)
    setHistoryDialog(false)
    setHistoryMsg({ type: 'ok', text: 'History deleted.' })
  }

  function closeAccountDialog() {
    setAccountDialog(false)
    setDelPassword('')
    setDelError('')
  }

  async function handleDeleteAccount() {
    if (!delPassword) {
      setDelError('Please enter your password.')
      return
    }
    setDelBusy(true)
    setDelError('')
    try {
      const uid = user.uid
      await deleteAccount(delPassword)
      clearHistory(uid)
    } catch (err) {
      setDelError(reauthMessage(err))
      setDelBusy(false)
    }
  }

  return (
    <>
      <div>
        <h1>Profile &amp; Settings</h1>
        <p className="sub">Manage your account.</p>
      </div>

      <div className="row">
        <form className="card col" onSubmit={handleName}>
          <h2>Profile</h2>
          <label className="fld">
            Full name
            <input className="in" type="text" autoComplete="name" value={name}
              onChange={(e) => setName(e.target.value)} />
          </label>
          <p className="sub">Email: {user.email}</p>
          <Msg m={nameMsg} />
          <div>
            <button className="btn" type="submit" disabled={nameBusy}>
              {nameBusy ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>

        <form className="card col" onSubmit={handlePassword}>
          <h2>Change password</h2>
          <label className="fld">
            Current password
            <input className="in" type="password" autoComplete="current-password" required
              value={current} onChange={(e) => setCurrent(e.target.value)} />
          </label>
          <label className="fld">
            New password
            <input className="in" type="password" autoComplete="new-password" required
              value={next} onChange={(e) => setNext(e.target.value)} />
          </label>
          <label className="fld">
            Confirm new password
            <input className="in" type="password" autoComplete="new-password" required
              value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </label>
          <Msg m={pwMsg} />
          <div>
            <button className="btn" type="submit" disabled={pwBusy}>
              {pwBusy ? 'Updating…' : 'Update password'}
            </button>
          </div>
        </form>
      </div>

      <div className="row">
        <section className="card col">
          <h2>Appearance</h2>
          <label className="chk">
            <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
            Dark mode
          </label>
        </section>

        <section className="card col">
          <h2>Data</h2>
          <Msg m={historyMsg} />
          <div className="row">
            <button type="button" className="btn btn2" onClick={() => setHistoryDialog(true)}>
              Delete my history
            </button>
            <button type="button" className="btn btn2" onClick={() => setAccountDialog(true)}>
              Delete account
            </button>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={historyDialog}
        title="Delete all history?"
        message="This removes all saved analyses from this browser. This cannot be undone."
        confirmLabel="Delete all"
        danger
        onConfirm={handleClearHistory}
        onCancel={() => setHistoryDialog(false)}
      />

      <ConfirmDialog
        open={accountDialog}
        title="Delete your account?"
        message="This permanently deletes your account and your saved history. Enter your password to confirm."
        confirmLabel="Delete account"
        danger
        busy={delBusy}
        onConfirm={handleDeleteAccount}
        onCancel={closeAccountDialog}
      >
        <label className="fld">
          Password
          <input className="in" type="password" autoComplete="current-password"
            value={delPassword} onChange={(e) => setDelPassword(e.target.value)} />
        </label>
        {delError && <p className="err" role="alert">{delError}</p>}
      </ConfirmDialog>
    </>
  )
}