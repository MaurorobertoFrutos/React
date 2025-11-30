export default function UserForm({ userData, handleChange, errors }) {
  return (
    <div className="card p-4 shadow-sm h-100">
      <h3>Datos del Solicitante</h3>
      <div className="mb-3">
        <label className="form-label">Nombre Completo</label>
        <input
          type="text"
          className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
          name="nombre"
          value={userData.nombre}
          onChange={handleChange}
        />
        {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Edad</label>
        <input
          type="number"
          className={`form-control ${errors.edad ? 'is-invalid' : ''}`}
          name="edad"
          value={userData.edad}
          onChange={handleChange}
        />
        {errors.edad && <div className="invalid-feedback">{errors.edad}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Tipo de Propiedad</label>
        <select className="form-select" name="tipoPropiedad" value={userData.tipoPropiedad} onChange={handleChange}>
          <option value="casa">Casa</option>
          <option value="departamento">Departamento</option>
          <option value="comercial">Local Comercial</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Ubicación de la propiedad</label>
        <select className="form-select" name="ubicacion" value={userData.ubicacion} onChange={handleChange}>
          <option value="ciudad">Ciudad</option>
          <option value="suburbio">Suburbio</option>
          <option value="rural">Zona Rural</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Igresa los Metros Cuadrados:</label>
        <input
          type="number"
          className={`form-control ${errors.metrosCuadrados ? 'is-invalid' : ''}`}
          name="metrosCuadrados"
          value={userData.metrosCuadrados}
          onChange={handleChange}
        />
        {errors.metrosCuadrados && (
          <div className="invalid-feedback">{errors.metrosCuadrados}</div>
        )}
      </div>

    
    </div>
  )
}