export default function CoverageOptions({ quote, selectedOptionIndex, onOptionSelect }) {
  return (
    <div className="card p-3">
      <h5>Opciones de Cobertura</h5>
      <div className="row">
        {quote.opciones.map((opt, i) => {
          const isSelected = selectedOptionIndex === i
          return (
            <div className="col-md-4 mb-3" key={i}>
              <div
                className={`card h-100 ${
                  isSelected ? 'border-success' : 'border-primary'
                }`}
                style={{ cursor: 'pointer' }}
                onClick={() => onOptionSelect(i)}
              >
                <div className="card-body">
                  <h6 className={`card-title ${isSelected ? 'text-success' : 'text-primary'}`}>
                    {opt.nombre}
                    {isSelected && ' ✓'}
                  </h6>
                  <p className="card-text small">{opt.cobertura}</p>
                  <p className="h5 mb-0">${opt.costoMensual.toFixed(2)}</p>
                  <p className="text-muted small">/ mes</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}