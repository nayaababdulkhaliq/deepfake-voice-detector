import { useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  updatePassword,
  deleteUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from 'firebase/auth'
import { auth } from '../firebase'
import { AuthContext } from './authContext'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [, setTick] = useState(0) // forces a re-render after profile changes

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  async function reauthenticate(password) {
    const u = auth.currentUser
    const cred = EmailAuthProvider.credential(u.email, password)
    await reauthenticateWithCredential(u, cred)
  }

  async function signUp(name, email, password) {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(cred.user, { displayName: name })
    setTick((n) => n + 1)
  }

  async function updateName(name) {
    await updateProfile(auth.currentUser, { displayName: name })
    setTick((n) => n + 1)
  }

  async function changePassword(current, next) {
    await reauthenticate(current)
    await updatePassword(auth.currentUser, next)
  }

  async function deleteAccount(password) {
    await reauthenticate(password)
    await deleteUser(auth.currentUser)
  }

  const value = {
    user,
    loading,
    signUp,
    updateName,
    changePassword,
    deleteAccount,
    signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
    logOut: () => signOut(auth),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}