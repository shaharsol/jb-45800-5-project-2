import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { Provider as Redux } from 'react-redux'
import Layout from '../layout/layout/Layout'
import store from '../../redux/store'

export default function App() {
  return (
    <>
      <BrowserRouter>
          <Redux store={store}>
            <Layout />
          </Redux> 
      </BrowserRouter>
    </>
  )
}