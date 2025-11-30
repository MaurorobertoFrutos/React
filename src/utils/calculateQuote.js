export function calculateQuote(data) {
  const baseRate = 10
  let factor = 1.0

  if (data.edad < 25) factor *= 1.3
    else if (data.edad > 65) factor *= 1.2

  if (data.tipoPropiedad === 'comercial') factor *= 1.5
  else if (data.tipoPropiedad === 'departamento') factor *= 0.9

  if (data.ubicacion === 'rural') factor *= 0.85
  else if (data.ubicacion === 'ciudad') factor *= 1.1

  if (data.historialReclamaciones) factor *= 1.4

  const primaAnual = data.metrosCuadrados * baseRate * factor

  return {
    primaAnual: parseFloat(primaAnual.toFixed(2)),
    opciones: [
      {
        nombre: 'Básico',
        cobertura: 'Daños estructurales menores',
        costoMensual: parseFloat((primaAnual * 0.8 / 12).toFixed(2)),
      },
      {
        nombre: 'Estándar',
        cobertura: 'Daños + robo parcial',
        costoMensual: parseFloat((primaAnual / 12).toFixed(2)),
      },
      {
        nombre: 'Premium',
        cobertura: 'Todo riesgo + asistencia 24/7',
        costoMensual: parseFloat((primaAnual * 1.3 / 12).toFixed(2)),
      },
    ],
  }
}