import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PortfolioProvider } from './context/PortfolioContext'
import Home from './pages/Home/Home'
import Generator from './pages/Generator/Generator'
import Preview from './pages/Preview/Preview'
import Navbar from './components/Navbar/Navbar'

function App() {
  return (
    <PortfolioProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-primary-500/30">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/generator" element={<Generator />} />
              <Route path="/preview" element={<Preview />} />
            </Routes>
          </main>
        </div>
      </Router>
    </PortfolioProvider>
  )
}

export default App
