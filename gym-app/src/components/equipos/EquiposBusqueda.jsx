import React, { useState, useEffect } from "react";
import { useDebounce } from "../Debounce";

export default function BusquedaFiltrosEquipos({
    Nombre_Equipo, setNombre_Equipo,
    Descripcion_Equipo, setDescripcion_Equipo,
    FechaAdquisicion_Equipo, setFechaAdquisicion_Equipo,
    FechaUltimoMantenimiento_Equipo, setFechaUltimoMantenimiento_Equipo,
    Disponible_Equipo, setDisponible_Equipo,
    TipoEquipo_Equipo, setTipoEquipo_Equipo,
    fetchEquipos,
    fetchProveedores,
}) {
  const [criterio, setCriterio] = useState(1);
  const [filterText, setFilterText] = useState("Nombre");

  const debouncedNombre = useDebounce(Nombre_Equipo, 500);
  const debouncedDescripcion = useDebounce(Descripcion_Equipo, 500);
  const debouncedFechaAdquisicion = useDebounce(FechaAdquisicion_Equipo, 1500);
  const debouncedFechaUltimoMantenimiento = useDebounce(FechaUltimoMantenimiento_Equipo, 2000);
  const debouncedDisponible = useDebounce(Disponible_Equipo, 2500);
  const debouncedTipoEquipo = useDebounce(TipoEquipo_Equipo, 500);

  const handleSelect = (event) => {
    const selectedCriterio = parseInt(event.target.value, 10);
    const selectedText = event.target.textContent;

    setCriterio(selectedCriterio);
    setFilterText(selectedText);

    // Resetear todos los valores cuando cambia el criterio
    setNombre_Equipo('');
    setDescripcion_Equipo('');
    setFechaAdquisicion_Equipo('');
    setFechaUltimoMantenimiento_Equipo('');
    setDisponible_Equipo('');
  };

  useEffect(() => {
    if (criterio === 1 && (debouncedNombre !== '' || debouncedDescripcion !== '')) {
      fetchEquipos();
    } else if (criterio === 3 && debouncedFechaAdquisicion !== '') {
      fetchEquipos();
    } else if (criterio === 4 && debouncedFechaUltimoMantenimiento !== '') {
      fetchEquipos();
    } else if (criterio === 5 && debouncedDisponible !== '') {
      fetchEquipos();
    } else if (criterio === 8 && debouncedTipoEquipo !== '') {
      fetchEquipos();
    } else{
        fetchEquipos();
    }
  }, [
    debouncedNombre, 
    debouncedDescripcion, 
    debouncedFechaAdquisicion, 
    debouncedFechaUltimoMantenimiento, 
    debouncedDisponible, 
    debouncedTipoEquipo, 
    criterio, 
  ]);

  return (
    <div className="input-group mb-3">
      <button
        className="btn btn-outline-secondary dropdown-toggle"
        style={{color:"#D7FB00"}} 
        type="button"
        data-bs-toggle="dropdown"
      >
        {filterText}
      </button>
      <ul className="dropdown-menu">
        <li>
          <a
            className="dropdown-item" style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 1, textContent: "Nombre" } })}
          >
            Nombre
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 3, textContent: "Fecha de Adquisición" } })}
          >
            Fecha de Adquisición
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 4, textContent: "Fecha Último Mantenimiento" } })}
          >
            Fecha Último Mantenimiento
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 5, textContent: "Disponible" } })}
          >
            Disponible
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 8, textContent: "Tipo de Equipos" } })}
          >
            Tipo de Equipos
          </a>
        </li>
      </ul>
      {criterio === 1 && (
        <>
          <input
            type="text"
            aria-label="Nombre"
            className="form-control"
            placeholder="Nombre"
            onChange={(e) => setNombre_Equipo(e.target.value)}
            value={Nombre_Equipo}
            maxLength="40"
            autoFocus
          />
          <input
            type="text"
            aria-label="Descripcion"
            className="form-control"
            placeholder="Descripcion"
            onChange={(e) => setDescripcion_Equipo(e.target.value)}
            value={Descripcion_Equipo}
            maxLength="40"
            autoFocus
          />
        </>
      )}

      {criterio === 3 && (
        <>
          <input
            type="number"
            className="form-control"
            aria-label="FechaAdquisicion"
            placeholder="FechaAdquisicion"
            onChange={(e) => setFechaAdquisicion_Equipo(e.target.value)}
            value={FechaAdquisicion_Equipo}
            maxLength="8"
            autoFocus
          />
        </>
      )}

      {criterio === 4 && (
        <>
          <input
            type="date"
            className="form-control"
            aria-label="Fecha Nacimiento"
            placeholder="Fecha Nacimiento"
            onChange={(e) => setFechaUltimoMantenimiento_Equipo(e.target.value)}
            value={FechaUltimoMantenimiento_Equipo}
            autoFocus
          />
        </>
      )}

      {criterio === 5 && (
        <>
          <select
            className="form-select"
            aria-label="Disponible"
            onChange={(e) => setDisponible_Equipo(e.target.value)}
            value={Disponible_Equipo}
            autoFocus
          >
            <option value="">Seleccione Disponible</option>
            <option value="M" style={{textAlign: "left", fontWeight: "bold"}}>Masculino</option>
            <option value="F" style={{textAlign: "left", fontWeight: "bold"}}>Femenino</option>
          </select>
        </>
      )}

      {criterio === 8 && (
        <>
          <select
            className="form-select"
            aria-label="Tipo de Equipos"
            onChange={(e) => setTipoEquipo_Equipo(e.target.value)}
            value={TipoEquipo_Equipo}
            autoFocus
          >
            <option value="">Seleccione Tipo de Equipo</option>
            <option value="1" style={{textAlign: "left", fontWeight: "bold"}}>Pesas</option>
            <option value="2" style={{textAlign: "left", fontWeight: "bold"}}>Cardio</option>
            <option value="3" style={{textAlign: "left", fontWeight: "bold"}}>Estatico</option>
          </select>
        </>
      )} 
    </div>
  );
}
