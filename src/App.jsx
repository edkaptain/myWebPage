import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Vector3 from './Site'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* NAV */}
      <nav style={{ padding: "10px" }}>
        <Link to="/">Inicio</Link> |{" "}
        <Link to="/vector3">Vector3</Link>
      </nav>

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <section id="center">
              <div className="hero">
                <img src={heroImg} className="base" width="170" height="179" alt="" />
                <img src={reactLogo} className="framework" alt="React logo" />
                <img src={viteLogo} className="vite" alt="Vite logo" />
              </div>

              <div>
                <h1>Sitio web de Eduardo</h1>

                {/* BOTÓN PARA IR A OTRA PÁGINA */}
                <Link to="/vector3">
                  <button>Ir a Vector3</button>
                </Link>
              </div>

              <button
                className="counter"
                onClick={() => setCount((count) => count + 1)}
              >
                Count is {count}
              </button>
            </section>
          }
        />

        {/* PÁGINA NUEVA */}
        <Route path="/vector3" element={<Vector3 />} />
      </Routes>
    </>
  )
}

export default App