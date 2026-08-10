import React from 'react'
import ReactDOM from 'react-dom/client'
/* globals first: component stylesheets must be able to override the
   shared .display / .pill rules without specificity gymnastics */
import './styles/globals.css'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
