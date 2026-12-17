import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router" 
import Reactdom from "react-dom/client"
import EventGeneral from "./Event"
import ScreenOne from "./LandingPaqge"
import Contestant from "./Contestant.jsx"
import './index.css'
import AdminOverall from "./Admin.jsx"
import App from './App.jsx'
import Payment from './PaymentPage.jsx'
Reactdom.createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
  <Routes>
  <Route path="/" element={<App />} />
  <Route path="/EventGeneral" element={<EventGeneral />} />
  <Route path="/ScreenOne" element={<ScreenOne />} />
  <Route path="/Contestant" element={<Contestant />} />
  <Route path="/Payment" element={<Payment />} />
  <Route path="/Admin" element={<Admin />} />
  </Routes>
  </BrowserRouter>
  </StrictMode>,
)
