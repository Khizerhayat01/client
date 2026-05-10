import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import customFetch from './utilities/fetchData.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const fetchData = async () => {
    try {
        const response = await customFetch.get('/test') 
        console.log('Fetched jobs:', response.data)
    } catch (error) {
        console.error('Status:', error.response?.status)
        console.error('Error:', error.response?.data)  // ✅ shows actual server error message
    }
  }
fetchData()
// fetch('/api/test') 
//   .then(res => res.json())
//   .then(data => {
//     console.log('Fetched jobs:', data);
//   })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <ToastContainer position='top-center' />
  </StrictMode>,
)
