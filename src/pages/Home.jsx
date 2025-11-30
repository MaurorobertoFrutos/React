import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import UserForm from '../components/UserForm'
import QuoteSummary from '../components/QuoteSummary'
import CoverageOptions from '../components/CoverageOptions'
import { calculateQuote } from '../utils/calculateQuote'

const USER_KEY = 'seguros_userData'
const HISTORY_KEY = 'seguros_historial'

const initialData = {
  nombre: '',
  edad: '',
  tipoPropiedad: 'casa',
  ubicacion: 'ciudad',
  metrosCuadrados: '',
  historialReclamaciones: false,
}

export default function Home() {
  const [userData, setUserData] = useState(initialData)
  const [quote, setQuote] = useState(null)
  const [errors, setErrors] = useState({})
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(USER_KEY)
      if (saved) {
        setUserData(JSON.parse(saved))
      }
    } catch (e) {
      console.error('Error al cargar datos:', e)
    }
  }, [])

  
  useEffect(() => {
    localStorage.setItem(USER_KEY, JSON.stringify(userData))
  }, [userData])


  useEffect(() => {
    const err = validate(userData)
    setErrors(err)

    if (Object.keys(err).length === 0 && userData.nombre.trim()) {
      setQuote(calculateQuote(userData))
      setSelectedOptionIndex(null)
    } else {
      setQuote(null)
      setSelectedOptionIndex(null)
    }
  }, [userData])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setUserData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value === '' ? '' : type === 'number' ? Number(value) : value,
    }))
  }

  const handleOptionSelect = (index) => {
    setSelectedOptionIndex(index === selectedOptionIndex ? null : index)
  }

  const handleSaveToHistory = () => {
    if (!quote) return
    try {
      const historial = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
      historial.unshift({
        id: Date.now(),
        fecha: new Date().toISOString(),
        userData: { ...userData },
        quote: { ...quote },
        selectedOptionIndex, 
      })
      localStorage.setItem(HISTORY_KEY, JSON.stringify(historial))
      alert('✅ Cotización guardada en el historial')
    } catch (e) {
      alert('❌ Error al guardar en historial')
    }
  }

  const handleReset = () => {
    setUserData(initialData)
    localStorage.removeItem(USER_KEY)
  }

  return (
    <div className="row">
      <div className="col-lg-6">
        <UserForm userData={userData} handleChange={handleChange} errors={errors} />
      </div>
      <div className="col-lg-6">
        {quote ? (
          <>
            <QuoteSummary quote={quote} />
            <CoverageOptions
              quote={quote}
              selectedOptionIndex={selectedOptionIndex}
              onOptionSelect={handleOptionSelect}
            />
            <div className="d-grid gap-2 mt-3">
              <button 
                className="btn btn-success" 
                onClick={handleSaveToHistory}
                disabled={selectedOptionIndex === null}
              >
                {selectedOptionIndex !== null 
                  ? `Guardar opción: ${quote.opciones[selectedOptionIndex]?.nombre}` 
                  : 'Selecciona una opción para guardar'}
              </button>
              <button className="btn btn-outline-secondary" onClick={handleReset}>
                Limpiar Formulario
              </button>
            </div>
          </>
        ) : (
          <div className="alert alert-info h-100 d-flex align-items-center">
            <div>
              Completa el formulario para ver opciones de cobertura.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function validate(data) {
  const e = {}
  if (!data.nombre.trim()) e.nombre = 'Requerido'
  if (!data.edad || data.edad < 18 || data.edad > 100) e.edad = 'Entre 18 y 100'
  if (!data.metrosCuadrados || data.metrosCuadrados <= 0) e.metrosCuadrados = 'Valor positivo'
  return e
}