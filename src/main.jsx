import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { PinnedMessagesProvider } from './contexts/PinMessageContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PinnedMessagesProvider>
       <App />
    </PinnedMessagesProvider>
  </StrictMode>,
)
