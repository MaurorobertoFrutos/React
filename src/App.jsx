import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">SegurosApp</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Formulario</Link>
            <Link className="nav-link" to="/historial">Historial</Link>
          </div>
        </div>
      </nav>

      <div className="container flex-grow-1">
        <Outlet />
      </div>

      <footer className="text-center py-3 mt-auto text-muted">
        © {new Date().getFullYear()} Simulador de Seguros
      </footer>
    </div>
  )
}