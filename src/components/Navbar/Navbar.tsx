import { NavLink } from 'react-router-dom'
import SearchBox from '../SearchBox/SearchBox'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { clearAllSelected } from '../../store/slices/selectedSlice'
import './Navbar.css'

function Navbar() {
  const dispatch = useAppDispatch()
  const selectedCount = useAppSelector((s) => s.selected.selectedIds.length)

  const handleResetSelection = () => {
    dispatch(clearAllSelected())
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <h1 className="brand">Cryptonite</h1>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/reports" className={({ isActive }) => (isActive ? 'active' : '')}>
            Reports
          </NavLink>
          <NavLink
            to="/recommendations"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Recommendations
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </nav>
        <div className="navbar-actions">
          <button
            type="button"
            className="btn-reset-selection"
            onClick={handleResetSelection}
            disabled={selectedCount === 0}
            title="Clear all coins selected for Reports and AI Recommendations"
            aria-label="Reset all selected coins"
          >
            Refresh selection
          </button>
          <SearchBox />
        </div>
      </div>
    </header>
  )
}

export default Navbar
