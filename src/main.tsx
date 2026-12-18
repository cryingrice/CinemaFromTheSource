import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from './components/Home';
import MovieDetails from './components/MovieDetails';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <BrowserRouter>
          <header className="site-header">
              <Link to="/" className="text-decoration-none">
                  <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img
                          src="/src/Images/Cinema.png"
                          alt="SiteLogo"
                          style={{ width: 'auto', height: 50 }}
                      />
                      Cinema From The Source
                  </h1>

     </Link>
    </header>

          <Routes>
              
      <Route path="/" element={<Home />} />

      <Route path="/movies/:id" element={<MovieDetails />} />

    </Routes>

          <footer className="site-footer">
      <small>Movie app in progress</small>
    </footer>

  </BrowserRouter>
  </StrictMode>,
)
