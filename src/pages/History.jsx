import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const HISTORY_KEY = 'seguros_historial'

export default function History() {
  const [historial, setHistorial] = useState([])

  useEffect(() => {
    try {
      const data = localStorage.getItem(HISTORY_KEY)
      if (data) {
        const parsed = JSON.parse(data)
        if (Array.isArray(parsed)) setHistorial(parsed)
      }
    } catch (e) {
      console.error('Error al cargar historial:', e)
      setHistorial([])
    }
  }, [])

  const clearHistory = () => {
    if (window.confirm('¿Borrar todo el historial?')) {
      localStorage.removeItem(HISTORY_KEY)
      setHistorial([])
    }
  }

  const formatDate = (iso) => {
    return new Date(iso).toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Historial</h2>
        <div>
          <button 
            className="btn btn-danger me-2" 
            onClick={clearHistory}
            disabled={historial.length === 0}
          >
            Limpiar Todo
          </button>
          <Link to="/" className="btn btn-primary">← Nuevo Cálculo</Link>
        </div>
      </div>

      {historial.length === 0 ? (
        <div className="alert alert-info">
          No hay cotizaciones guardadas. <Link to="/">Genera una</Link> y selecciona una opción para guardar.
        </div>
      ) : (
        <div className="row">
          {historial.map((item) => (
            <div className="col-12 mb-3" key={item.id}>
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <h5 className="card-title mb-1">{item.userData.nombre}</h5>
                    <small className="text-muted">{formatDate(item.fecha)}</small>
                  </div>
                  <p>
                    <strong>{item.userData.tipoPropiedad}</strong> en {item.userData.ubicacion} 
                    ({item.userData.metrosCuadrados} m²)
                  </p>
                  <div className="row">
                    {item.quote.opciones.map((opt, i) => {
                      const fueSeleccionada = item.selectedOptionIndex === i
                      return (
                        <div className="col-md-4 mb-2" key={i}>
                          <div
                            className={`p-2 rounded ${
                              fueSeleccionada
                                ? 'border-success bg-success bg-opacity-10'
                                : 'border-light bg-light'
                            }`}
                          >
                            <strong>{opt.nombre}</strong><br />
                            <span>${opt.costoMensual.toFixed(2)}/mes</span>
                            {fueSeleccionada && (
                              <span className="text-success ms-2">✓ Elegida</span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <small className="text-muted">
                    Prima anual: ${item.quote.primaAnual.toFixed(2)}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}