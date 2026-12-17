import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import Home from './pages/Home'
import Resort from './pages/Resort'
import Accommodation from './pages/Accommodation'
import AccommodationDetail from './pages/AccommodationDetail'
import Experiences from './pages/Experiences'
import ExperienceDetail from './pages/ExperienceDetail'
import Dining from './pages/Dining'
import Wellness from './pages/Wellness'
import Destination from './pages/Destination'
import Gallery from './pages/Gallery'
import Journal from './pages/Journal'
import JournalDetail from './pages/JournalDetail'
import Reservations from './pages/Reservations'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/resort" element={<Resort />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/accommodation/:slug" element={<AccommodationDetail />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/experiences/:slug" element={<ExperienceDetail />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/destination" element={<Destination />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalDetail />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
