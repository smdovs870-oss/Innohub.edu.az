import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Faq from './Faq.jsx'
import Footer from './Footer'
import Kalemdar from './Kalemdar'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Kalemdar />
    <Faq />
    <Footer />
  </StrictMode>,
)
