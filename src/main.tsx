import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Appss from './s.jsx'

import MyApp from './r.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    
    <MyApp />
  </StrictMode>,
)
