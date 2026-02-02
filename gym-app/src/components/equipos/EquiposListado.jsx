import moment from "moment";
import React, { useState, useCallback, useEffect } from 'react';
import ProveedoresListado from '../proveedores/ProveedoresListado.jsx';
// import ProveedoresRegistro from '../proveedores/ProveedoresRegistro.jsx';
import Popup from "../Popup.jsx";

export default function EquiposListado({
  TituloAccionABMC,
  AccionABMC,
  setAccionABMC,
  ItemsEquipos,
  Volver,
  Suspender,
  Consultar,
  Modificar,
  ActivarDesactivar,
  Imprimir,
  trigger,
  setTrigger,
  setPaginaEquipos,

  paginaEquipos,
  registrosTotalEquipos,
  PaginasEquipos,
  fetchEquipos,
  tamañoPaginaEquipos,
  setTamañoPaginaEquipos,

  PaginasProveedores,
  setPaginasProveedores,
  setPaginaProveedores,
  paginaProveedores,
  registrosTotalProveedores,
  setRegistrosTotalProveedores,
  ItemsProveedores,
  setItemsProveedores,
  ItemProveedor,
  setItemProveedor,
  fetchProveedores,
  GrabarProveedor,
  tamañoPaginaProveedores,
  setTamañoPaginaProveedores,
  equipoObservado, 
  setEquipoObservado,

}) {
  const [popupState, setPopupState] = useState({
    consultar: false,
    registrar: false,
  });

  const handleEquipoClick = useCallback((Item, ot) => {
    setEquipoObservado(Item);
    setPopupState((prevState) => ({
      ...prevState,
      consultar: ot === 1,
      registrar: ot === 2,
    }));
  }, []);

  useEffect(() => {

    fetchEquipos(paginaEquipos, tamañoPaginaEquipos);
  }, [paginaEquipos, tamañoPaginaEquipos]);

  return (
    <div>
      <main>
        <div className="table-responsive">
          <table className="table table-hover table-sm table-bordered table-striped">
            <thead>
              <tr>
                <th className="text-center">Nombre</th>
                <th className="text-center">Descripcion</th>
                <th className="text-center">Fecha de Adquisición</th>
                <th className="text-center">Fecha Último Mantenimiento</th>
                <th className="text-center">Disponibilidad</th>
                <th className="text-center text-nowrap">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ItemsEquipos?.map((Item, index) => (
                <tr key={Item.IdEquipos || index}>
                  <td>{Item.Nombre}</td>
                  <td className="text-end">{Item.Nombre}</td>
                  <td className="text-end">{Item.Descripcion}</td>
                  <td className="text-end text-center">
                    {moment(Item.FechaAdquisicion).format("DD/MM/YYYY")}
                  </td>
                  <td className="text-end text-center">
                    {moment(Item.FechaUltimoMantenimiento).format("DD/MM/YYYY")}
                  </td>
                  <td className="text-end">{Item.Disponible}</td>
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
                      className="btn btn-sm btn-outline-primary"
                      title="Consultar Proveedor"
                      onClick={() => handleEquipoClick(Item, 1)}
                    >
                      <i className="fa fa-address-card"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      title="Añadir Proveedor"
                      onClick={() => handleEquipoClick(Item, 2)}
                    >
                      <i className="fa fa-plus"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="paginador">
            <div className="row">
              <div className="col">
                <span className="pyBadge">Registros: {registrosTotalEquipos}</span>
              </div>
              <div className="col">
                Mostrar: 
                <input
                  type="number"
                  min="1"
                  value={tamañoPaginaEquipos}
                  onChange={(e) => {
                    const newValue = Math.max(1, Number(e.target.value));
                    setTamañoPaginaEquipos(newValue);
                    setPaginaEquipos(1);  // Reset to the first page when page size changes
                  }}
                />
              </div>
              <div className="col text-center">
                Página: &nbsp;
                <select
                  value={paginaEquipos}
                  onChange={(e) => {
                    setPaginaEquipos(Number(e.target.value));
                  }}
                >
                  {PaginasEquipos?.map((x) => (
                    <option value={x} key={x}>
                      {x}
                    </option>
                  ))}
                </select>
                &nbsp; de {PaginasEquipos?.length}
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
      <Popup trigger={popupState.consultar} setTrigger={() => setPopupState((prevState) => ({ ...prevState, consultar: false }))}>
        {AccionABMC === "L" && (
          <ProveedoresListado
            {...{
              equipoObservado,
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
              popupState,
              setPopupState,
            }}
          />
        )}
      </Popup>
      {/* <Popup trigger={popupState.registrar} setTrigger={() => setPopupState((prevState) => ({ ...prevState, registrar: false }))}>
        <ProveedoresRegistro
          {...{
            TituloAccionABMC,
            AccionABMC,
            setAccionABMC,
            ItemProveedor,
            equipoObservado,
            GrabarProveedor,
            setButtonPopupRegistrar: (state) => setPopupState((prevState) => ({ ...prevState, registrar: state })),
            buttonPopupRegistrar: popupState.registrar,
          }}
        />
      </Popup> */}
    </div>
  );
}
