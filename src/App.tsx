import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Cv } from './pages/Cv'
import { Home } from './pages/Home'
import { Photos } from './pages/Photos'
import { Travaux } from './pages/Travaux'

/** Vite BASE_URL always ends with `/`; React Router basename must not. */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cv" element={<Cv />} />
          <Route path="travaux" element={<Travaux />} />
          <Route path="photos" element={<Photos />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
