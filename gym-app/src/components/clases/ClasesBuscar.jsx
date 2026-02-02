import React, { useState, useEffect } from "react";
import { useDebounce } from "./../Debounce"; // Ajusta la ruta según sea necesario

export default function BusquedaFiltrosClases({
    Descripcion_Clase, setDescripcion_Clase,
    Dia_Clase, setDia_Clase,
    HoraInicio_Clase, setHoraInicio_Clase,
    HoraFin_Clase, setHoraFin_Clase,
    Cupo_Clase, setCupo_Clase,
    IdTipoMembresia_Clase, setIdTipoMembresia_Clase,
    fetchClases,
}) {
  const [criterio, setCriterio] = useState(1); // Estado para el criterio seleccionado
  const [filterText, setFilterText] = useState("Descripción"); // Texto descriptivo del criterio seleccionado

  const debouncedDescripcion = useDebounce(Descripcion_Clase, 500);
  const debouncedDia = useDebounce(Dia_Clase, 500);
  const debouncedHoraInicio = useDebounce(HoraInicio_Clase, 1500);
  const debouncedHoraFin = useDebounce(HoraFin_Clase, 2000);
  const debouncedCupo = useDebounce(Cupo_Clase, 500);
  const debouncedIdTipoMembresia = useDebounce(IdTipoMembresia_Clase, 1500);

  const handleSelect = (event) => {
    const selectedCriterio = parseInt(event.target.value, 10);
    const selectedText = event.target.textContent;

    setCriterio(selectedCriterio);
    setFilterText(selectedText);

    // Resetear todos los valores cuando cambia el criterio
    setDescripcion_Clase('');
    setDia_Clase('');
    setHoraInicio_Clase('');
    setHoraFin_Clase('');
    setCupo_Clase('');
    setIdTipoMembresia_Clase('');
  };

  // Efecto para realizar la búsqueda cuando cambian los criterios o los valores debounced
  useEffect(() => {
    // Realiza la búsqueda dependiendo del criterio seleccionado y el valor debounced correspondiente
    switch (criterio) {
      case 1:
        fetchClases(debouncedDescripcion);
        break;
      case 3:
        fetchClases(debouncedDia);
        break;
      case 4:
        fetchClases(debouncedHoraInicio);
        break;
      case 5:
        fetchClases(debouncedHoraFin);
        break;
      case 6:
        fetchClases(debouncedCupo);
        break;
      case 8:
        fetchClases(debouncedIdTipoMembresia);
        break;
      default:
        break;
    }
  }, [
    debouncedDescripcion,
    debouncedDia,
    debouncedHoraInicio,
    debouncedHoraFin,
    debouncedCupo,
    debouncedIdTipoMembresia,
    criterio,
    fetchClases,
  ]);

  return (
    <div className="input-group mb-3">
      {/* Dropdown para seleccionar el criterio de búsqueda */}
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
            onClick={() => handleSelect({ target: { value: 1, textContent: "Descripción" } })}
          >
            Descripción
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 3, textContent: "Día" } })}
          >
            Día
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 4, textContent: "Hora de Inicio" } })}
          >
            Hora de Inicio
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 5, textContent: "Hora de Fin" } })}
          >
            Hora de Fin
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 6, textContent: "Cupo" } })}
          >
            Cupo
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 8, textContent: "Id Tipo de Membresía" } })}
          >
            Id Tipo de Membresía
          </a>
        </li>
      </ul>
      {criterio === 1 && (
        <>
          <input
            type="text"
            aria-label="Descripcion"
            className="form-control"
            placeholder="Descripción"
            onChange={(e) => setDescripcion_Clase(e.target.value)}
            value={Descripcion_Clase}
            maxLength="40"
            autoFocus
          />
        </>
      )}

      {criterio === 3 && (
        <>
          <input
            type="text"
            aria-label="Dia"
            className="form-control"
            placeholder="Día"
            onChange={(e) => setDia_Clase(e.target.value)}
            value={Dia_Clase}
            maxLength="40"
            autoFocus
          />
        </>
      )}

      {criterio === 4 && (
        <>
          <input
            type="number"
            className="form-control"
            aria-label="HoraInicio"
            placeholder="Hora de Inicio"
            onChange={(e) => setHoraInicio_Clase(e.target.value)}
            value={HoraInicio_Clase}
            maxLength="8"
            autoFocus
          />
        </>
      )}

      {criterio === 5 && (
        <>
          <input
            type="date"
            className="form-control"
            aria-label="HoraFin"
            placeholder="Hora de Fin"
            onChange={(e) => setHoraFin_Clase(e.target.value)}
            value={HoraFin_Clase}
            autoFocus
          />
        </>
      )}

      {criterio === 6 && (
        <>
          <input
            type="number"
            className="form-control"
            aria-label="Cupo"
            placeholder="Cupo"
            onChange={(e) => setCupo_Clase(e.target.value)}
            value={Cupo_Clase}
            autoFocus
          />
        </>
      )}

      {criterio === 8 && (
        <>
          <span className="input-group-text">+1</span>
          <input
            type="text"
            className="form-control"
            aria-label="IdTipoMembresia"
            placeholder="Id Tipo de Membresía"
            onChange={(e) => setIdTipoMembresia_Clase(e.target.value)}
            value={IdTipoMembresia_Clase}
            maxLength="15"
            autoFocus
          />
        </>
      )}
    </div>
  );
}
