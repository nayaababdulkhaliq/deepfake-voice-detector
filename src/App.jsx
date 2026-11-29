import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Analyze from './pages/Analyze'
import Result from './pages/Result'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/result" element={<Result />} />
      </Route>
      <Route path="*" element={<Navigate to="/analyze" replace />} />
    </Routes>
  )
}