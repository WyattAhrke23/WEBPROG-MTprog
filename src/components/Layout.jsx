import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import useTheme from '../hooks/useTheme.js'

export default function Layout() {
  const [theme, toggleTheme] = useTheme()
  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 pb-8 pt-4">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
