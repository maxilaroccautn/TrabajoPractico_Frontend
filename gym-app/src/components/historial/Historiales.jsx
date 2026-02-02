import React, { useState, useEffect } from "react";
import moment from "moment";
import HistorialesBuscar from "./HistorialesBuscar";
import HistorialesListado from "./HistorialesListado";
import HistorialesRegistro from "./HistorialesRegistro";
import { historialesService } from "../../services/historiales.service";
import modalDialogService from "../../services/modalDialog.service";

function Historiales() {
  const TituloAccionABMC = {
    A: "(Agregar)",
    B: "(Eliminar)",
    M: "(Modificar)",
    C: "(Consultar)",
    L: "(Listado)",
  };
  const [AccionABMC, setAccionABMC] = useState("L");

  const [Nombre, setNombre] = useState("");

  const [Historiales, setClases] = useState(null);
  const [Historial, setClase] = useState(null); 
  const [RegistrosTotal, setRegistrosTotal] = useState(0);
  const [Pagina, setPagina] = useState(1);
  const [Paginas, setPaginas] = useState([]);

  useEffect(() => {
    Buscar('', 1); 
  }, []); 



  async function Buscar(_pagina) {
    if (_pagina && _pagina !== Pagina) {
      setPagina(_pagina);
    }
    else {
      _pagina = Pagina;
    }
    modalDialogService.BloquearPantalla(true);
    const data = await historialesService.Buscar(Historial, _pagina);
    modalDialogService.BloquearPantalla(false);
    setHistoriales(data.Historiales);
    setRegistrosTotal(data.RegistrosTotal);

    const arrPaginas = [];
    for (let i = 1; i <= Math.ceil(data.RegistrosTotal / 10); i++) {
      arrPaginas.push(i);
    }
    setPaginas(arrPaginas);
  }

  async function BuscarPorId(Historial, accionABMC) {
    const data = await historialService.BuscarPorId(Historial);
    setHistorial(data);
    setAccionABMC(accionABMC);
  }

  function Consultar(Historial) {
    BuscarPorId(Historial, "C"); 
  }
  function Modificar(item) {
    BuscarPorId(Historial, "M"); 
  }

  async function Agregar() {
    setAccionABMC("A");
    setItem({
        IdHistorial: 0,
        Grade: "",
        CantMembers: "",
        StartDate: "",
        EndDate: "",
        IdInstructores: "",
    });
  }

  async function Imprimir() {
    const historialesResp = await historialesService.Buscar();
    const historiales = historialesResp.Historiales;
  
    const printContainer = document.createElement('div');
    printContainer.innerHTML = `
      <h1>Listado de Historiales</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Grado</th>
            <th>Cantidad de miembros</th>
            <th>Fecha de Inicio</th>
            <th>Fecha de Finalización</th>
            <th>ID de Instructores</th>
          </tr>
        </thead>
        <tbody>
          ${historiales.map((historial, index) => `
            <tr>
              <td>${historial.IdHistorial}</td>
              <td>${historial.Grade}</td>
              <td>${historial.CantMembers}</td>
              <td>${historial.StartDate}</td>
              <td>${historial.EndDate}</td>
              <td>${historial.IdInstructores}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContainer.outerHTML);
    printWindow.document.close();
    printWindow.print();
    printWindow.close();
  }

  async function ActivarDesactivar(Historial) {
    modalDialogService.Confirm(
      "Esta seguro que quiere dar baja al miembro?",
      undefined,
      undefined,
      undefined,
      async () => {
        await historialesService.ActivarDesactivar(Historial);
        await Buscar();
      }
    );
  }

  async function Grabar(Historial) {
    try {
      await historialesService.Grabar(Historial);
    } catch (error) {
      modalDialogService.Alert(
        error?.response?.data?.message ?? error.toString()
      );
      return;
    }
    await Buscar();
    Volver();

   
    modalDialogService.Alert(
      "Registro " +
        (AccionABMC === "A" ? "agregado" : "modificado") +
        " correctamente."
    );
  }

  function Volver() {
    setAccionABMC("L");
  }

  return (
    <div>
      <div className="tituloPagina">
        Historiales <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && (
        <form>
          <div className="container-fluid">
            <div className="row">
              <div className="col-sm-4 col-md-2">
                <label className="col-form-label">Nombre:</label>
              </div>
              <div className="col-sm-8 col-md-4">
                <input
                  type="text"
                  className="form-control"
                  onChange={(e) => setNombre(e.target.value)}
                  value={Nombre}
                  maxLength="55"
                  autoFocus
                />
              </div>
            </div>

            <hr />

            {/* Botones */}
            <div className="row">
              <div className="col text-center botones">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => Buscar(1)}
                >
                  <i className="fa fa-search"> </i> Buscar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => Agregar()}
                >
                  <i className="fa fa-plus"> </i> Agregar
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Tabla de resutados de busqueda y Paginador */}
      {AccionABMC === "L" && Historiales?.length > 0 && (
        <HistorialesListado
          {...{
            Historiales,
            /*Suspender,*/
            Consultar,
            Modificar,
            ActivarDesactivar,
            Imprimir,
            Pagina,
            RegistrosTotal,
            Paginas,
            Buscar,
          }}
        />
      )}

      {AccionABMC === "L" && Items?.length === 0 && (
        <div className="alert alert-info mensajesAlert">
          <i className="fa fa-exclamation-sign"></i>
          No se encontraron registros...
        </div>
      )}

      {/* Formulario de alta/modificacion/consulta */}
      {AccionABMC !== "L" && (
        <HistorialesRegistro {...{ AccionABMC, Historial, Grabar, Volver }} />
      )}
    </div>
  );
}
export { Historiales };