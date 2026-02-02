import moment from "moment";
import React, { useState, useEffect } from 'react';
import { clasesService } from '../../services/clases.service';
import Popup from "../Popup.jsx";

export default function ClasesListado({
  TituloAccionABMC,
  AccionABMC,
  setAccionABMC,
  Volver,
  Suspender,
  Consultar,
  Modificar,
  ActivarDesactivar,
  Imprimir,
  trigger,
  setTrigger,
  setPaginaClases,

  paginaClases,
  registrosTotalClases,
  PaginasClases,
  tamañoPaginaClases,
  setTamañoPaginaClases,

  PaginasMembresias,
  setPaginasMembresias,
  setPaginaMembresias,
  paginaMembresias,
  registrosTotalMembresias,
  setRegistrosTotalMembresias,
  ItemsMembresias,
  setItemsMembresias,
  ItemMembresia,
  setItemMembresia,
  fetchMembresias,
  GrabarMembresia,
  tamañoPaginaMembresias,
  setTamañoPaginaMembresias,
  miembroObservado, 
  setMiembroObservado,
  fetchClases,
  ItemsClases,
}) {
  useEffect(() => {
    fetchClases(paginaClases, tamañoPaginaClases);
  }, [paginaClases, tamañoPaginaClases]);
  console.log(ItemsClases);

  return (
    <div>
      <main>
        <div className="table-responsive">
          <table className="table table-hover table-sm table-bordered table-striped">
            <thead>
              <tr>
                <th className="text-center">Descripción</th>
                <th className="text-center">Día</th>
                <th className="text-center">Hora Inicio</th>
                <th className="text-center">Hora Fin</th>
                <th className="text-center">Cupo</th>
                <th className="text-center">Tipo Membresía</th>
                <th className="text-center text-nowrap">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ItemsClases.map((Item, index) => (
                <tr key={Item.IdClase || index}>
                  <td>{Item.Descripcion}</td>
                  <td className="text-end text-center">
                    {moment(Item.Dia).format("DD/MM/YYYY")}
                  </td>
                  <td className="text-end">{Item.HoraInicio}</td>
                  <td className="text-end">{Item.HoraFin}</td>
                  <td className="text-end">{Item.Cupo}</td>
                  <td className="text-end">{Item.TipoMembresia}</td>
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="paginador">
            <div className="row">
              <div className="col">
                <span className="pyBadge">Registros: {registrosTotalClases}</span>
              </div>
              <div className="col">
                Mostrar: 
                <input
                  type="number"
                  min="1"
                  value={tamañoPaginaClases}
                  onChange={(e) => {
                    const newValue = Math.max(1, Number(e.target.value));
                    setTamañoPaginaClases(newValue);
                    setPaginaClases(1);  // Reset to the first page when page size changes
                  }}
                />
              </div>
              <div className="col text-center">
                Página: &nbsp;
                <select
                  value={paginaClases}
                  onChange={(e) => {
                    setPaginaClases(Number(e.target.value));
                  }}
                >
                  {PaginasClases?.map((x) => (
                    <option value={x} key={x}>
                      {x}
                    </option>
                  ))}
                </select>
                &nbsp; de {PaginasClases?.length}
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
      <Popup trigger={trigger} setTrigger={setTrigger}>
        {/* Contenido del Popup */}
      </Popup>
    </div>
  );
}
