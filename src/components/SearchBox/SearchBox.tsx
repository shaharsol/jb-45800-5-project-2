import type { ChangeEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { setQuery } from '../../store/slices/searchSlice'
import './SearchBox.css'

function SearchBox() {
  const query = useAppSelector((s) => s.search.query)
  const dispatch = useAppDispatch()

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setQuery(event.target.value))
  }

  return (
    <input
      className="search-box"
      type="text"
      value={query}
      onChange={handleChange}
      placeholder="Search coins..."
      aria-label="Search coins"
    />
  )
}

export default SearchBox
