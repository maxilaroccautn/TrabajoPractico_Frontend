import React, { useState, useEffect } from "react";
import { useDebounce } from "./../Debounce"; // Ajusta la ruta según sea necesario

export default function BusquedaFiltrosInstructores({
    Nombre_Instructor, setNombre_Instructor,
    Apellido_Instructor, setApellido_Instructor,
    DNI_Instructor, setDNI_Instructor,
    Email_Instructor, setEmail_Instructor,
    Genero_Instructor, setGenero_Instructor,
    NumeroTelefono_Instructor, setNumeroTelefono_Instructor,
    fetchInstructores,
}) {
  const [criterio, setCriterio] = useState(1);
  const [filterText, setFilterText] = useState("Nombre y Apellido");

  const debouncedNombre = useDebounce(Nombre_Instructor, 500);
  const debouncedApellido = useDebounce(Apellido_Instructor, 500);
  const debouncedDNI = useDebounce(DNI_Instructor, 1500);
  const debouncedGenero = useDebounce(Genero_Instructor, 500);
  const debouncedNumeroTelefono = useDebounce(NumeroTelefono_Instructor, 1500);

  const handleSelect = (event) => {
    const selectedCriterio = parseInt(event.target.value, 10);
    const selectedText = event.target.textContent;

    setCriterio(selectedCriterio);
    setFilterText(selectedText);

    // Resetear todos los valores cuando cambia el criterio
    setNombre_Instructor('');
    setApellido_Instructor('');
    setDNI_Instructor('');
    setGenero_Instructor('');
    setEmail_Instructor('');
    setNumeroTelefono_Instructor('');
  };

  useEffect(() => {
    if (criterio === 1 && (debouncedNombre !== '' || debouncedApellido !== '')) {
      fetchInstructores();
    } else if (criterio === 3 && debouncedDNI !== '') {
      fetchInstructores();
    } else if (criterio === 5 && debouncedGenero !== '') {
      fetchInstructores();
    } else if (criterio === 6 && debouncedNumeroTelefono !== '') {
      fetchInstructores();
    } else{
        fetchInstructores();
    }
  }, [
    debouncedNombre, 
    debouncedApellido, 
    debouncedDNI, 
    debouncedGenero, 
    debouncedNumeroTelefono, 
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
            className="dropdown-item"
            href="#"
            onClick={() => handleSelect({ target: { value: 1, textContent: "Nombre y Apellido" } })}
          >
            Nombre y Apellido
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            href="#"
            onClick={() => handleSelect({ target: { value: 3, textContent: "DNI" } })}
          >
            DNI
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            href="#"
            onClick={() => handleSelect({ target: { value: 5, textContent: "Genero" } })}
          >
            Genero
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            href="#"
            onClick={() => handleSelect({ target: { value: 6, textContent: "Numero de Telefono" } })}
          >
            Numero de Telefono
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
            onChange={(e) => setNombre_Instructor(e.target.value)}
            value={Nombre_Instructor}
            maxLength="40"
            autoFocus
          />
          <input
            type="text"
            aria-label="Apellido"
            className="form-control"
            placeholder="Apellido"
            onChange={(e) => setApellido_Instructor(e.target.value)}
            value={Apellido_Instructor}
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
            aria-label="DNI"
            placeholder="DNI"
            onChange={(e) => setDNI_Instructor(e.target.value)}
            value={DNI_Instructor}
            maxLength="8"
            autoFocus
          />
        </>
      )}

      {criterio === 5 && (
        <>
          <select
            className="form-select"
            aria-label="Genero"
            onChange={(e) => setGenero_Instructor(e.target.value)}
            value={Genero_Instructor}
            autoFocus
          >
            <option value="">Seleccione Genero</option>
            <option value="M" style={{textAlign: "left", fontWeight: "bold"}}>Masculino</option>
            <option value="F" style={{textAlign: "left", fontWeight: "bold"}}>Femenino</option>
          </select>
        </>
      )}

      {criterio === 6 && (
        <>
            <span className="input-group-text">+54</span>
            <input
                type="text"
                className="form-control"
                aria-label="Numero de Telefono"
                placeholder="Numero de Telefono"
                onChange={(e) => setNumeroTelefono_Instructor(e.target.value)}
                value={NumeroTelefono_Instructor}
                maxLength="15"
                autoFocus
            />
        </>
      )}
    </div>
  );
}
