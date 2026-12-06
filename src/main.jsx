import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './lib/AuthContext'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Toaster position='top-center' />
        <AuthProvider>
            <App />
        </AuthProvider>
    </BrowserRouter>
)
