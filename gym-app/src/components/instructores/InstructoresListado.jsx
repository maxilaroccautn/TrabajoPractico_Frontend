import moment from "moment";
import React, { useState, useCallback, useEffect } from 'react';


export default function InstructoresListado({
  TituloAccionABMC,
  AccionABMC,
  setAccionABMC,
  ItemsInstructores,
  Volver,
  Suspender,
  Consultar,
  Modificar,
  ActivarDesactivar,
  Imprimir,
  PaginasInstructores,
  setPaginasInstructores,
  paginaInstructores,
  setPaginaInstructores,
  setRegistrosTotalInstructores,
  registrosTotalInstructores,
  fetchInstructores,
  
  trigger,
  setTrigger,
  tamañoPaginaInstructores,
  setTamañoPaginaInstructores
}) {

  useEffect(() => {
    fetchInstructores(paginaInstructores, tamañoPaginaInstructores);
  }, [  paginaInstructores, tamañoPaginaInstructores]);
  console.log("Soy itemsInstructores")
  console.log(ItemsInstructores);

  return (
    <div>
      <main>
        <div className="table-responsive">
          <table className="table table-hover table-sm table-bordered table-striped">
            <thead>
              <tr>
              <th className="text-center">DNI</th>
                <th className="text-center">Nombre</th>
                <th className="text-center">Apellido</th>
                <th className="text-center">Email</th>
                <th className="text-center">Número de Telefono</th>
                <th className="text-center text-nowrap">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ItemsInstructores.map((Item, index) => (
                <tr key={Item.IdInstructores||index}>
                  <td>{Item.DNI}</td>
                  <td>{Item.Nombre}</td>
                  <td className="text-center">{Item.Apellido}</td>
                  <td className="text-center">{Item.Email}</td>
                  <td className="text-center">{Item.NumeroTelefono}</td>
                  <td className="text-center text-nowrap">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      title="Consultar"
                      onClick={() => Consultar(Item)}
                    >
                      <i className="fa fa-eye"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      title="Modificar"
                      onClick={() => Modificar(Item)}
                    >
                      <i className="fa fa-pencil"></i>
                    </button>
                    <button
                      className={
                        "btn btn-sm " +
                        (Item.Activo
                          ? "btn-outline-danger"
                          : "btn-outline-success")
                      }
                      title={Item.Activo ? "suspender" : "reincorporar"}
                      onClick={() => Suspender(Item)}
                    >
                      <i
                        className={"fa fa-" + (Item.Activo ? "times" : "check")}
                      ></i>
                  </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="paginador">
            <div className="row">
              <div className="col">
                <span className="pyBadge">Registros: {registrosTotalInstructores}</span>
              </div>
              <div className="col">
                Mostrar: 
                <input
                  type="number"
                  min="1"
                  value={tamañoPaginaInstructores}
                  onChange={(e) => {
                    const newValue = Math.max(1, Number(e.target.value));
                    setTamañoPaginaInstructores(newValue);
                    setPaginaInstructores(1);  // Reset to the first page when page size changes
                  }}
                />
              </div>
              <div className="col text-center">
                Página: &nbsp;
                <select
                  value={paginaInstructores}
                  onChange={(e) => {
                    setPaginaInstructores(Number(e.target.value));
                  }}
                >
                  {PaginasInstructores?.map((x) => (
                    <option value={x} key={x}>
                      {x}
                    </option>
                  ))}
                </select>
                &nbsp; de {PaginasInstructores?.length}
              </div>
              <div className="col">
                <button className="btn btn-primary float-end" onClick={Imprimir}>
                  <i className="fa fa-print"></i>Imprimir
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
    </div>
  );
}
