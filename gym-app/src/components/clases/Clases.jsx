import React, { useState, useEffect, useContext } from "react";
import ClasesListado from "./ClasesListado";
import ClasesRegistro from "./ClasesRegistro";
import BusquedaFiltrosClases from "./ClasesBuscar";
import { clasesService } from "../../services/clases.service";
import modalDialogService from "../../services/modalDialog.service";
import { GymContext } from '../GymManager';

function Clases() {
  const {
    ItemClase, setItemClase,
    ItemsClases, setItemsClases,
    PaginasClases, setPaginasClases,
    paginaClases, setPaginaClases,
    tamañoPaginaClases, setTamañoPaginaClases,
    Descripcion_Clase, setDescripcion_Clase,
    Dia_Clase, setDia_Clase,
    HoraInicio_Clase, setHoraInicio_Clase,
    HoraFin_Clase, setHoraFin_Clase,
    Cupo_Clase, setCupo_Clase,
    IdTipoClase_Clase, setIdTipoClase_Clase,
    registrosTotalClases,
    fetchClases,
    trigger,
    setTrigger,
    TituloAccionABMC,
    AccionABMC,
    setAccionABMC,
  } = useContext(GymContext);
  console.log(ItemsClases);
  useEffect(() => {
    setItemsClases(ItemsClases);
  }, [ItemsClases, setItemsClases]);

  const buscarPorId = async (idClase, accionABMC) => {
    try {
      const data = await clasesService.BuscarPorId(idClase);
      setItemClase(data);
      setAccionABMC(accionABMC);
    } catch (error) {
      modalDialogService.Alert(
        error?.response?.data?.message ?? error.toString()
      );
    }
  };
  
  const consultar = (idClase) => buscarPorId(idClase, "C");

  const modificar = (idClase) => buscarPorId(idClase, "M");

  const agregar = () => {
    setAccionABMC("A");
    setItemClase({
      IdClase: 0,
      Descripcion: "",
      Dia: "",
      HoraInicio: "",
      HoraFin: "",
      Cupo: "",
      IdTipoClase: 0,
    });
  };

  const imprimir = async () => {
    const clasesResp = await clasesService.Buscar(paginaClases);
    const clases = clasesResp.ItemsClases;

    const printContainer = document.createElement('div');
    printContainer.innerHTML = `
      <h1>Listado de Clases</h1>
      <table>
        <thead>
          <tr>
            <th>Id Clase</th>
            <th>Descripcion</th>
            <th>Dia</th>
            <th>Hora de Inicio</th>
            <th>Hora de Fin</th>
            <th>Cupo</th>
            <th>Tipo Clase</th>
          </tr>
        </thead>
        <tbody>
          ${clases.map((clase) => `
            <tr>
              <td>${clase.IdClase}</td>
              <td>${clase.Descripcion}</td>
              <td>${clase.Dia}</td>
              <td>${clase.HoraInicio}</td>
              <td>${clase.HoraFin}</td>
              <td>${clase.Cupo}</td>
              <td>${clase.IdTipoClase}</td>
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
  };

  const grabar = async (ItemClase) => {
    try {
      await clasesService.Grabar(ItemClase);
    } catch (error) {
      modalDialogService.Alert(
        error?.response?.data?.message ?? error.toString()
      );
      return;
    }
    await fetchClases();
    volver();
    modalDialogService.Alert(
      `Registro ${AccionABMC === "A" ? "agregado" : "modificado"} correctamente.`
    );
  };

  const volver = () => {
    setAccionABMC("L");
  };

  return (
    <div>
      <div className="tituloPagina">
        Clases <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && (
        <form>
          <div className="container-fluid">
            {/*<BusquedaFiltrosClases
              {...{
                Descripcion_Clase, setDescripcion_Clase,
                Dia_Clase, setDia_Clase,
                HoraInicio_Clase, setHoraInicio_Clase,
                HoraFin_Clase, setHoraFin_Clase,
                Cupo_Clase, setCupo_Clase,
                IdTipoClase_Clase, setIdTipoClase_Clase,
                fetchClases,
              }}
            />*/}
            <hr />
            <div className="row">
              <div className="col text-center botones">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => fetchClases(
                    paginaClases, 
                    tamañoPaginaClases, 
                    Dia_Clase, 
                    Descripcion_Clase, 
                    HoraInicio_Clase, 
                    HoraFin_Clase, 
                    Cupo_Clase, 
                    IdTipoClase_Clase, 
                  )}
                >
                  <i className="fa fa-search"></i> Buscar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={agregar}
                >
                  <i className="fa fa-plus"></i> Agregar
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {AccionABMC === "L" && ItemsClases?.length > 0 && (
        <ClasesListado
          {...{
            TituloAccionABMC,
            Grabar: grabar,
            Volver: volver,
            AccionABMC,
            setAccionABMC,
            ItemsClases,
            Consultar: consultar,
            Modificar: modificar,
            Imprimir: imprimir,
            trigger,
            setTrigger,
            paginaClases,
            setPaginaClases,
            registrosTotalClases,
            PaginasClases,
            fetchClases,
            tamañoPaginaClases,
            setTamañoPaginaClases,
          }}
        />
      )}

      {AccionABMC === "L" && ItemsClases?.length === 0 && (
        <div className="alert alert-info mensajesAlert">
          <i className="fa fa-exclamation-sign"></i>
          No se han encontrado registros...
        </div>
      )}

      {AccionABMC !== "L" && (
        <ClasesRegistro
          {...{ AccionABMC, ItemClase, Grabar: grabar, Volver: volver }}
        />
      )}
    </div>
  );
}

export default Clases;