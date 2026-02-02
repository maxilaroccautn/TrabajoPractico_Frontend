import React, { useEffect } from "react";
import moment from "moment";
import "./../../App.css";

export default function MembresiasListado({
  ItemsMembresias,
  Consultar,
  Modificar,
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
  miembroObservado,
  setMiembroObservado,
  tipoMembresia,
  setTipoMembresia,
  fetchTipoMembresia,
}) {
  useEffect(() => {
    fetchMembresias(paginaMembresias, tamañoPaginaMembresias, miembroObservado.IdMiembro);
  }, [paginaMembresias, tamañoPaginaMembresias, miembroObservado.IdMiembro]);
   
  if (!ItemsMembresias || ItemsMembresias.length === 0) {
    return (
      <div>
        <h1 className="heading3">
          {miembroObservado.Nombre} {miembroObservado.Apellido}
        </h1>
        <h1 className="heading3">El miembro no posee ninguna membresía.</h1>
      </div>
    );
  } else {
    return (
      <div>
        <div>
          <h3 className="heading3">
            {miembroObservado.Nombre} {miembroObservado.Apellido}
          </h3>
          <h3 className="heading3">ID: {miembroObservado.IdMiembro}</h3>
        </div>
        <div className="table-responsive">
          <MembresiasTable ItemsMembresias={ItemsMembresias} tipoMembresia={tipoMembresia}/>
          <Pagination
            registrosTotalMembresias={registrosTotalMembresias}
            paginaMembresias={paginaMembresias}
            PaginasMembresias={PaginasMembresias}
            tamañoPaginaMembresias={tamañoPaginaMembresias}
            setTamañoPaginaMembresias={setTamañoPaginaMembresias}
            setPaginaMembresias={setPaginaMembresias}
            Imprimir={Imprimir}
          />
        </div>
      </div>
    );
  }

  function MembresiasTable({ ItemsMembresias, getTipoMembresiaNombre }) {
    return (
      <table className="table table-hover table-sm table-bordered table-striped">
        <thead>
          <tr>
            <th className="text-center">Tipo Membresía</th>
            <th className="text-center">Fecha Inicio</th>
            <th className="text-center">Fecha Fin</th>
            <th className="text-center">Vence en</th>
            <th className="text-center">Descuento</th>
            <th className="text-center">Monto Total</th>
            <th className="text-center">Monto Final</th>
          </tr>
        </thead>
        <tbody>
          {ItemsMembresias.map((item, index) => {
            const tipo = tipoMembresia.find((item2) => item2.IdTipoMembresia === item.IdTipoMembresia);
            if (tipo) {
              const fechaFin = moment(item.FechaFin);
              const today = moment();
              const diff = fechaFin.diff(today, 'days');
              const months = Math.floor(diff / 30);
              const days = diff % 30;
              let venceEnText;
              if (fechaFin.isBefore(today)) {
                venceEnText = 'Vencida';
              } else {
                venceEnText = `${months} meses y ${days} días`;
              }
              return (
                <tr key={item.IdMembresia || index}>
                  <td>{tipo.Nombre}</td>
                  <td className="text-end text-center">
                    {moment(item.FechaInicio).format("DD/MM/YYYY")}
                  </td>
                  <td className="text-end text-center">
                    {moment(item.FechaFin).format("DD/MM/YYYY")}
                  </td>
                  <td className="text-end text-center">
                    {venceEnText}
                  </td>
                  <td>{`${item.Descuento * 100}%`}</td>
                  <td>{item.MontoTotal}</td>
                  <td>{item.MontoFinal}</td>
                </tr>
              );
            }
            return null;
          })}
        </tbody>
      </table>
    );
  }

  function Pagination({
    registrosTotalMembresias,
    paginaMembresias,
    PaginasMembresias,
    tamañoPaginaMembresias,
    setTamañoPaginaMembresias,
    setPaginaMembresias,
    Imprimir,
  }) {
    return (
      <div className="paginador">
        <div className="row">
          <div className="col">
            <span className="pyBadge">Registros: {registrosTotalMembresias}</span>
          </div>
          <div className="col">
            Mostrar:
            <input
              type="number"
              min="1"
              value={tamañoPaginaMembresias}
              onChange={(e) => {
                const newValue = Math.max(1, Number(e.target.value));
                setTamañoPaginaMembresias(newValue);
                setPaginaMembresias(1); // Reset to the first page when page size changes
              }}
            />
          </div>
          <div className="col text-center">
            Página: &nbsp;
            <select
              value={paginaMembresias}
              onChange={(e) => {
                setPaginaMembresias(Number(e.target.value));
              }}
            >
              {PaginasMembresias.map((x) => (
                <option value={x} key={x}>
                  {x}
                </option>
              ))}
            </select>
            &nbsp; de {PaginasMembresias.length}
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
