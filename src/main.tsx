import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
/**
 * This is the entry point of the React application. It imports the necessary modules and renders the App component into the root element of the HTML document. The React.StrictMode is used to highlight potential problems in the application during development.
 */