import {  Routes ,Route } from "react-router-dom";
import { Home } from './pages/Home'
import { Programme } from './pages/Programme'
import { ArtistPage } from './pages/ArtistPage'
import { Planning } from './pages/Planning'
import { Passeport } from './pages/Passeport' 
import { Layout } from "./Components/Layout";
import './index.css'

export default function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="programme" element={<Programme />} />
        <Route path="programme/:artistId" element={<ArtistPage />} />
        <Route path="planning" element={<Planning />} />
        <Route path="passeport" element={<Passeport />} />
      </Route>
    </Routes>

  
    

  )
}
