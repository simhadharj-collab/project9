import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MarksContext } from './MarksContext.jsx'
import MarksProvider from './MarksContext.jsx'
createRoot(document.getElementById('root')).render(
  <MarksProvider>
     <App />
  </MarksProvider>
  
  
)
