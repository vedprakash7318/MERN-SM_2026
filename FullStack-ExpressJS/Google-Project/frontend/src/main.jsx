import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId='922619645132-dtbe1ahg1qeln405n9dub41vie7ivtqr.apps.googleusercontent.com'>

      <App />

    </GoogleOAuthProvider>
  </StrictMode>,
)
