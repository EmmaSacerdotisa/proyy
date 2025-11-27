import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Principal from './Principal.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Principal tit="WEB2" nom="Juan"/>
    <Principal tit="WEB2" nom="Pablo"/>
  </StrictMode>,
)
