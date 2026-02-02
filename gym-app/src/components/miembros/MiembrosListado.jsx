import moment from "moment";
import React, { useState, useCallback, useEffect } from "react";
import MembresiasListado from "../membresias/MembresiasListado";
import MembresiasRegistro from "../membresias/MembresiasRegistro";
import Popup from "../Popup.jsx";

export default function MiembrosListado({
  TituloAccionABMC,
  AccionABMC,
  setAccionABMC,
  ItemsMiembros,
  Volver,
  Suspender,
  Consultar,
  Modificar,
  ActivarDesactivar,
  Imprimir,
  trigger,
  setTrigger,
  setPaginaMiembros,
  paginaMiembros,
  registrosTotalMiembros,
  PaginasMiembros,
  fetchMiembros,
  tamañoPaginaMiembros,
  setTamañoPaginaMiembros,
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
  tipoMembresia,
  setTipoMembresia,
  fetchTipoMembresia,
}) {
  const [popupState, setPopupState] = useState({
    consultar: false,
    registrar: false,
  });

  const handleMiembroClick = useCallback(async (Item, ot) => {
    setMiembroObservado(Item);
    await fetchMembresias(paginaMembresias, tamañoPaginaMembresias, Item.IdMiembro);
    setPopupState((prevState) => ({
      ...prevState,
      consultar: ot === 1,
      registrar: ot === 2,
    }));
  }, [fetchMembresias, paginaMembresias, tamañoPaginaMembresias]);

  useEffect(() => {
    fetchMiembros(paginaMiembros, tamañoPaginaMiembros);
  }, [paginaMiembros, tamañoPaginaMiembros]);

  return (
    <div>
      <main>
        <div className="table-responsive">
          <table className="table table-hover table-sm table-bordered table-striped">
            <thead>
              <tr>
                <th className="text-center">Nombre</th>
                <th className="text-center">Apellido</th>
                <th className="text-center">Email</th>
                <th className="text-center">Fecha Nacimiento</th>
                <th className="text-center text-nowrap">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ItemsMiembros?.map((Item, index) => (
                <tr key={Item.IdMiembros || index}>
                  <td>{Item.Nombre}</td>
                  <td className="text-end">{Item.Apellido}</td>
                  <td className="text-end">{Item.Email}</td>
                  <td className="text-end text-center">
                    {moment(Item.FechaNacimiento).format("DD/MM/YYYY")}
                  </td>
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
                      title="Consultar Membresia"
                      onClick={() => handleMiembroClick(Item, 1)}
                    >
                      <i className="fa fa-address-card"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      title="Añadir Membresia"
                      onClick={() => handleMiembroClick(Item, 2)}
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
                <span className="pyBadge">Registros: {registrosTotalMiembros}</span>
              </div>
              <div className="col">
                Mostrar:
                <input
                  type="number"
                  min="1"
                  value={tamañoPaginaMiembros}
                  onChange={(e) => {
                    const newValue = Math.max(1, Number(e.target.value));
                    setTamañoPaginaMiembros(newValue);
                    setPaginaMiembros(1); // Reset to the first page when page size changes
                  }}
                />
              </div>
              <div className="col text-center">
                Página: &nbsp;
                <select
                  value={paginaMiembros}
                  onChange={(e) => {
                    setPaginaMiembros(Number(e.target.value));
                  }}
                >
                  {PaginasMiembros?.map((x) => (
                    <option value={x} key={x}>
                      {x}
                    </option>
                  ))}
                </select>
                &nbsp; de {PaginasMiembros?.length}
              </div>
              <div className="col">
                <button className="btn btn-primary float-end" onClick={Imprimir}>
                  <i className="fa fa-print"></i> Imprimir
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Popup trigger={popupState.consultar} setTrigger={() => setPopupState((prevState) => ({ ...prevState, consultar: false }))}>
        {AccionABMC === "L" && (
          <MembresiasListado
            {...{
              miembroObservado,
              ItemsMembresias,
              Suspender,
              Consultar,
              Modificar,
              ActivarDesactivar,
              Imprimir,
              setPaginasMembresias,
              setPaginaMembresias,
              paginaMembresias,
              PaginasMembresias,
              registrosTotalMembresias,
              fetchMembresias,
              GrabarMembresia,
              tamañoPaginaMembresias,
              setTamañoPaginaMembresias,
              popupState,
              setPopupState,
              tipoMembresia,
              setTipoMembresia,
              fetchTipoMembresia,
            }}
          />
        )}
      </Popup>
      <Popup trigger={popupState.registrar} setTrigger={() => setPopupState((prevState) => ({ ...prevState, registrar: false }))}>
        <MembresiasRegistro
          {...{
            TituloAccionABMC,
            AccionABMC,
            setAccionABMC,
            ItemMembresia,
            miembroObservado,
            GrabarMembresia,
            tipoMembresia,
            setTipoMembresia,
            fetchTipoMembresia,
            tamañoPaginaMembresias,
            paginaMembresias,
            fetchMembresias,
            ItemsMembresias,
            setButtonPopupRegistrar: (state) => setPopupState((prevState) => ({ ...prevState, registrar: state })),
            buttonPopupRegistrar: popupState.registrar,
          }}
        />
      </Popup>
    </div>
  );
}


