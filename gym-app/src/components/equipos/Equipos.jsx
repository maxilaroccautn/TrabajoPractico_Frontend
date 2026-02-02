import React, { useState, useEffect, useContext } from "react";
import EquiposListado from "./EquiposListado";
import EquiposRegistro from "./EquiposRegistro";
import BusquedaFiltrosEquipos from "./EquiposBusqueda"
import { equiposService } from "../../services/equipos.service";
import modalDialogService from "../../services/modalDialog.service";
import { GymContext } from '../GymManager';

function Equipos() {
  const {
    ItemEquipo, setItemEquipo,
    ItemsEquipos, setItemsEquipos,
    PaginasEquipos, setPaginasEquipos,
    paginaEquipos, setPaginaEquipos,
    tamañoPaginaEquipos, setTamañoPaginaEquipos,
    Nombre_Equipo, setNombre_Equipo,
    Descripcion_Equipo, setDescripcion_Equipo,
    FechaAdquisicion_Equipo, setFechaAdquisicion_Equipo,
    FechaUltimoMantenimiento_Equipo, setFechaUltimoMantenimiento_Equipo,
    Disponible_Equipo, setDisponible_Equipo,
    TipoEquipo_Equipo, setTipoEquipo_Equipo,
    registrosTotalEquipos,
    fetchEquipos,


    PaginasProveedores,
    setPaginasProveedores,
    paginaProveedores,
    setPaginaProveedores,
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


    trigger,
    setTrigger,
    TituloAccionABMC,
    AccionABMC,
    setAccionABMC,
  } = useContext(GymContext);

  useEffect(() => {
    setItemsEquipos(ItemsEquipos);
  }, [ItemsEquipos, setItemsEquipos]);

  const buscarPorId = async (ItemEquipo, accionABMC) => {
    const data = await equiposService.BuscarPorId(ItemEquipo);
    setItemEquipo(data);
    setAccionABMC(accionABMC);
  };
  

  const consultar = (ItemEquipo) => buscarPorId(ItemEquipo, "C");

  const modificar = (ItemEquipo) => buscarPorId(ItemEquipo, "M");

  const suspender = async (ItemEquipo) => {
    modalDialogService.Confirm(
      `¿Está seguro que quiere ${ItemEquipo.Disponible ? "reincorporar" : "suspender"} al equipo?`,
      undefined,
      undefined,
      undefined,
      async () => {
        ItemEquipo.Disponible = !ItemEquipo.Disponible;
        await equiposService.Suspender(ItemEquipo);
        await fetchEquipos();
      }
    );
  };

  const agregar = () => {
    setAccionABMC("A");
    setItemEquipo({
      IdEquipo: 0,
      Nombre: "",
      Descripcion: "",
      FechaAdquisicion: "",
      FechaUltimoMantenimiento: "",
      Disponible: true,
    });
  };

  const imprimir = async () => {
    const equiposResp = await equiposService.Buscar(paginaEquipos);
    const equipos = equiposResp.ItemsEquipos;

    const printContainer = document.createElement('div');
    printContainer.innerHTML = `
      <h1>Listado de Equipos</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripcion</th>
            <th>Fecha de Adquisición</th>
            <th>Fecha Último Mantenimiento</th>
            <th>Disponible</th>
          </tr>
        </thead>
        <tbody>
          ${equipos.map((equipo) => `
            <tr>
              <td>${equipo.IdEquipo}</td>
              <td>${equipo.Nombre}</td>
              <td>${equipo.Descripcion}</td>
              <td>${equipo.FechaAdquisicion}</td>
              <td>${equipo.FechaUltimoMantenimiento}</td>
              <td>${equipo.Disponible}</td>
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

  const activarDesactivar = async (item) => {
    modalDialogService.Confirm(
      "¿Está seguro que quiere dar de baja al equipo?",
      undefined,
      undefined,
      undefined,
      async () => {
        await equiposService.ActivarDesactivar(item);
        await fetchEquipos();
      }
    );
  };

  const grabar = async (ItemEquipo) => {
    try {
      await equiposService.Grabar(ItemEquipo);
    } catch (error) {
      modalDialogService.Alert(
        error?.response?.data?.message ?? error.toString()
      );
      return;
    }
    await fetchEquipos();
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
        Equipos <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && (
        <form>
          <div className="container-fluid">
            <BusquedaFiltrosEquipos
            {...{
              Nombre_Equipo, setNombre_Equipo,
              Descripcion_Equipo, setDescripcion_Equipo,
              FechaAdquisicion_Equipo, setFechaAdquisicion_Equipo,
              FechaUltimoMantenimiento_Equipo, setFechaUltimoMantenimiento_Equipo,
              Disponible_Equipo, setDisponible_Equipo,
              TipoEquipo_Equipo, setTipoEquipo_Equipo,
              fetchEquipos,
            }}/>
            <hr />
            <div className="row">
              <div className="col text-center botones">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => fetchEquipos(
                    paginaEquipos, 
                    tamañoPaginaEquipos, 
                    Nombre_Equipo, 
                    Descripcion_Equipo, 
                    FechaAdquisicion_Equipo, 
                    FechaUltimoMantenimiento_Equipo, 
                    Disponible_Equipo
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

      {AccionABMC === "L" && ItemsEquipos?.length > 0 && (
        <EquiposListado
          {...{
            TituloAccionABMC,
            Grabar: grabar,
            Volver: volver,
            AccionABMC,
            setAccionABMC,
            ItemsEquipos,
            Suspender: suspender,
            Consultar: consultar,
            Modificar: modificar,
            ActivarDesactivar: activarDesactivar,
            Imprimir: imprimir,
            trigger,
            setTrigger,



            paginaEquipos,
            setPaginaEquipos,
            registrosTotalEquipos,
            PaginasEquipos,
            fetchEquipos,
            tamañoPaginaEquipos,
            setTamañoPaginaEquipos,


            
            PaginasProveedores,
            setPaginasProveedores,
            paginaProveedores,
            setPaginaProveedores,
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

          }}
        />
      )}

      {AccionABMC === "L" && ItemsEquipos?.length === 0 && (
        <div className="alert alert-info mensajesAlert">
          <i className="fa fa-exclamation-sign"></i>
          No se han encontrado registros...
        </div>
      )}

      {AccionABMC !== "L" && (
        <EquiposRegistro
          {...{ AccionABMC, ItemEquipo, Grabar: grabar, Volver: volver }}
        />
      )}
    </div>
  );
}

export default Equipos;
