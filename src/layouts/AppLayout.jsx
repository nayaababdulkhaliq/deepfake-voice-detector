import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'

export default function AppLayout() {
  return (
    <div className="app">
      <Header />
      <div className="mid">
        <Sidebar />
        <main className="mn">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  )
}