import React, { useEffect, useState } from "react";
import moment from "moment";
import "./../../App.css";

export default function ProveedoresListado({
  ItemsProveedores,
  Suspender,
  Consultar,
  Modificar,
  ActivarDesactivar,
  Imprimir,
  setPaginasProveedores,
  setPaginaProveedores,
  paginaProveedores,
  PaginasProveedores,
  registrosTotalProveedores,
  fetchProveedores,
  GrabarProveedor,
  tamañoPaginaProveedores,
  setTamañoPaginaProveedores,
  equipoObservado, 
  setEquipoObservado,

}) {
  useEffect(() => {
    fetchProveedores(paginaProveedores, tamañoPaginaProveedores, equipoObservado.IdEquipo);
  }, [paginaProveedores, tamañoPaginaProveedores, equipoObservado.IdEquipo]);

  if (!ItemsProveedores || ItemsProveedores.length === 0) {
    return( 
    <div>
      <h1 className="heading3">{equipoObservado.Nombre}</h1>
      <h1 className="heading3">El equipo no posee ningún proveedor.</h1>
    </div>)
  }else{
    return (
      <div>
        <div>
          <h3 className="heading3">{equipoObservado.Nombre}</h3>
          <h3 className="heading3">ID: {equipoObservado.IdEquipo}</h3>
        </div>
        <div className="table-responsive">
          <ProveedoresTable ItemsProveedores={ItemsProveedores} />
          <Pagination 
            registrosTotalProveedores={registrosTotalProveedores}
            paginaProveedores={paginaProveedores}
            PaginasProveedores={PaginasProveedores}
            tamañoPaginaProveedores={tamañoPaginaProveedores}
            setTamañoPaginaProveedores={setTamañoPaginaProveedores}
            setPaginaProveedores={setPaginaProveedores}
            Imprimir={Imprimir}
          />
        </div>
      </div>
    );
  }

  function ProveedoresTable({ ItemsProveedores }) {
    return (
      <table className="table table-hover table-sm table-bordered table-striped">
        <thead>
          <tr>
            <th className="text-center">ID Proveedor</th>
            <th className="text-center">Nombre</th>
            <th className="text-center">Numero de Teléfono</th>
            <th className="text-center">Dirección</th>
          </tr>
        </thead>
        <tbody>
          {ItemsProveedores.map((item, index) => (
            <tr key={item.IdProveedor || index}>
              <td>{item.Nombre}</td>
              <td>{item.NumeroTelefono}</td>
              <td>{item.Direccion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  function Pagination({ 
    registrosTotalProveedores,
    paginaProveedores,
    PaginasProveedores,
    tamañoPaginaProveedores,
    setTamañoPaginaProveedores,
    setPaginaProveedores,
    Imprimir,
  }) {
    return (
      <div className="paginador">
        <div className="row">
          <div className="col">
            <span className="pyBadge">Registros: {registrosTotalProveedores}</span>
          </div>
          <div className="col">
            Mostrar: 
            <input
              type="number"
              min="1"
              value={tamañoPaginaProveedores}
              onChange={(e) => {
                const newValue = Math.max(1, Number(e.target.value));
                setTamañoPaginaProveedores(newValue);
                setPaginaProveedores(1);
              }}
            />
          </div>
          <div className="col text-center">
            Página: &nbsp;
            <select
              value={paginaProveedores}
              onChange={(e) => {
                setPaginaProveedores(Number(e.target.value));
              }}
            >
              {PaginasProveedores.map((x) => (
                <option value={x} key={x}>
                  {x}
                </option>
              ))}
            </select>
            &nbsp; de {PaginasProveedores.length}
          </div>
          <div className="col">
            <button className="btn btn-primary float-end" onClick={Imprimir}>
              <i className="fa fa-print"></i> Imprimir
            </button>
          </div>
        </div>
      </div>
    );
  }
}
