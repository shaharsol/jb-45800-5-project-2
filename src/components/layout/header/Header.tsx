import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <div className='Header'>
      <NavLink to="/home">Home</NavLink>
      <NavLink to="/reports">Reports</NavLink>
      <NavLink to="/recommendtions">Recommendations</NavLink>
      <NavLink to="/about">About</NavLink>
    </div>
  )
}