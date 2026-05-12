import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import HeroBanner from './components/HeroBanner/HeroBanner'
import Navbar from './components/Navbar/Navbar'
import About from './pages/About'
import Home from './pages/Home'
import Recommendations from './pages/Recommendations'
import Reports from './pages/Reports'
import { store } from './store'
import './App.css'

function AppShell() {
  const location = useLocation()

  return (
    <div className="app-shell">
      <Navbar />
      {location.pathname === '/' && <HeroBanner />}
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </Provider>
  )
}

export default App
