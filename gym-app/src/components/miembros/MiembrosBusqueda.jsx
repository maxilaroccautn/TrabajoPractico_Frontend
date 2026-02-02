import React, { useState, useEffect } from "react";
import { useDebounce } from "./../Debounce"; // Ajusta la ruta según sea necesario

export default function BusquedaFiltrosMiembros({
    Nombre_Miembro, setNombre_Miembro,
    Apellido_Miembro, setApellido_Miembro,
    DNI_Miembro, setDNI_Miembro,
    FechaNacimiento_Miembro, setFechaNacimiento_Miembro,
    Email_Miembro, setEmail_Miembro,
    Genero_Miembro, setGenero_Miembro,
    TipoMembresia_Miembro, setTipoMembresia_Miembro,
    NumeroTelefono_Miembro, setNumeroTelefono_Miembro,
    fetchMiembros,
}) {
  const [criterio, setCriterio] = useState(1);
  const [filterText, setFilterText] = useState("Nombre y Apellido");

  const debouncedNombre = useDebounce(Nombre_Miembro, 500);
  const debouncedApellido = useDebounce(Apellido_Miembro, 500);
  const debouncedDNI = useDebounce(DNI_Miembro, 1500);
  const debouncedFechaNacimiento = useDebounce(FechaNacimiento_Miembro, 2000);
  const debouncedGenero = useDebounce(Genero_Miembro, 500);
  const debouncedNumeroTelefono = useDebounce(NumeroTelefono_Miembro, 1500);
  const debouncedTipoMembresia = useDebounce(TipoMembresia_Miembro, 500);

  const handleSelect = (event) => {
    const selectedCriterio = parseInt(event.target.value, 10);
    const selectedText = event.target.textContent;

    setCriterio(selectedCriterio);
    setFilterText(selectedText);

    // Resetear todos los valores cuando cambia el criterio
    setNombre_Miembro('');
    setApellido_Miembro('');
    setDNI_Miembro('');
    setFechaNacimiento_Miembro('');
    setGenero_Miembro('');
    setEmail_Miembro('');
    setNumeroTelefono_Miembro('');
  };

  useEffect(() => {
    if (criterio === 1 && (debouncedNombre !== '' || debouncedApellido !== '')) {
      fetchMiembros();
    } else if (criterio === 3 && debouncedDNI !== '') {
      fetchMiembros();
    } else if (criterio === 4 && debouncedFechaNacimiento !== '') {
      fetchMiembros();
    } else if (criterio === 5 && debouncedGenero !== '') {
      fetchMiembros();
    } else if (criterio === 6 && debouncedNumeroTelefono !== '') {
      fetchMiembros();
    } else if (criterio === 8 && debouncedTipoMembresia !== '') {
      fetchMiembros();
    } else{
        fetchMiembros();
    }
  }, [
    debouncedNombre, 
    debouncedApellido, 
    debouncedDNI, 
    debouncedFechaNacimiento, 
    debouncedGenero, 
    debouncedNumeroTelefono, 
    debouncedTipoMembresia, 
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
            onClick={() => handleSelect({ target: { value: 1, textContent: "Nombre y Apellido" } })}
          >
            Nombre y Apellido
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 3, textContent: "DNI" } })}
          >
            DNI
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 4, textContent: "Fecha Nacimiento" } })}
          >
            Fecha Nacimiento
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 5, textContent: "Genero" } })}
          >
            Genero
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 6, textContent: "Numero de Telefono" } })}
          >
            Numero de Telefono
          </a>
        </li>
        <li>
          <a
            className="dropdown-item"
            style={{textAlign: "left", fontWeight: "bold"}}
            href="#"
            onClick={() => handleSelect({ target: { value: 8, textContent: "Tipo de Membresias" } })}
          >
            Tipo de Membresias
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
            onChange={(e) => setNombre_Miembro(e.target.value)}
            value={Nombre_Miembro}
            maxLength="40"
            autoFocus
          />
          <input
            type="text"
            aria-label="Apellido"
            className="form-control"
            placeholder="Apellido"
            onChange={(e) => setApellido_Miembro(e.target.value)}
            value={Apellido_Miembro}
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
            onChange={(e) => setDNI_Miembro(e.target.value)}
            value={DNI_Miembro}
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
            onChange={(e) => setFechaNacimiento_Miembro(e.target.value)}
            value={FechaNacimiento_Miembro}
            autoFocus
          />
        </>
      )}

      {criterio === 5 && (
        <>
          <select
            className="form-select"
            aria-label="Genero"
            onChange={(e) => setGenero_Miembro(e.target.value)}
            value={Genero_Miembro}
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
            <input
                type="text"
                className="form-control"
                aria-label="Numero de Telefono"
                placeholder="Numero de Telefono"
                onChange={(e) => setNumeroTelefono_Miembro(e.target.value)}
                value={NumeroTelefono_Miembro}
                maxLength="15"
                autoFocus
            />
        </>
      )}

      {criterio === 8 && (
        <>
          <select
            className="form-select"
            aria-label="Tipo de Membresias"
            onChange={(e) => setTipoMembresia_Miembro(e.target.value)}
            value={TipoMembresia_Miembro}
            autoFocus
          >
            <option value="">Seleccione Tipo de Membresia</option>
            <option value="1" style={{textAlign: "left", fontWeight: "bold"}}>Básica</option>
            <option value="2" style={{textAlign: "left", fontWeight: "bold"}}>Estándar</option>
            <option value="3" style={{textAlign: "left", fontWeight: "bold"}}>Premium</option>
          </select>
        </>
      )}
    </div>
  );
}
