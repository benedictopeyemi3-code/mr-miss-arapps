import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router" 
import Reactdom from "react-dom/client"
import EventOverall from "./Event"
import ScreenOne from "./LandingPaqge"
import Contestant from "./Contestant.jsx"
import './index.css'
import App from './App.jsx'
import Payment from './PaymentPage.jsx'
Reactdom.createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
  <Routes>
  <Route path="/" element={<App />} />
  <Route path="/EventOverall" element={<EventOverall />} />
  <Route path="/ScreenOne" element={<ScreenOne />} />
  <Route path="/Contestant" element={<Contestant />} />
  <Route path="/Payment" element={<Payment />} />
  </Routes>
  </BrowserRouter>
  </StrictMode>,
)
