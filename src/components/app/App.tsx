import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Layout from '../layout/layout/Layout'

export default function App() {
  return (
    <>
      <BrowserRouter>
          {/* <Redux store={store}>
            <Layout />
          </Redux> */}
          <Layout />
      </BrowserRouter>
    </>
  )
}