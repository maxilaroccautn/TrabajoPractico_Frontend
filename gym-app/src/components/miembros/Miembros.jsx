import React, { useState, useEffect, useContext } from "react";
import MiembrosListado from "./MiembrosListado";
import MiembrosRegistro from "./MiembrosRegistro";
import BusquedaFiltrosMiembros from "./MiembrosBusqueda"
import { miembrosService } from "../../services/miembros.service";
import modalDialogService from "../../services/modalDialog.service";
import { GymContext } from '../GymManager';

function Miembros() {
  const {
    ItemMiembro, setItemMiembro,
    ItemsMiembros, setItemsMiembros,
    PaginasMiembros, setPaginasMiembros,
    paginaMiembros, setPaginaMiembros,
    tamañoPaginaMiembros, setTamañoPaginaMiembros,
    Nombre_Miembro, setNombre_Miembro,
    Apellido_Miembro, setApellido_Miembro,
    DNI_Miembro, setDNI_Miembro,
    FechaNacimiento_Miembro, setFechaNacimiento_Miembro,
    Email_Miembro, setEmail_Miembro,
    Genero_Miembro, setGenero_Miembro,
    TipoMembresia_Miembro, setTipoMembresia_Miembro,
    NumeroTelefono_Miembro, setNumeroTelefono_Miembro,
    registrosTotalMiembros,
    fetchMiembros,


    PaginasMembresias,
    setPaginasMembresias,
    paginaMembresias,
    setPaginaMembresias,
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


    trigger,
    setTrigger,
    TituloAccionABMC,
    AccionABMC,
    setAccionABMC,


    tipoMembresia, 
    setTipoMembresia,
    fetchTipoMembresia,
  } = useContext(GymContext);

  useEffect(() => {
    setItemsMiembros(ItemsMiembros);
  }, [ItemsMiembros, setItemsMiembros]);

  const buscarPorId = async (ItemMiembro, accionABMC) => {
    const data = await miembrosService.BuscarPorId(ItemMiembro);
    setItemMiembro(data);
    setAccionABMC(accionABMC);
  };
  

  const consultar = (ItemMiembro) => buscarPorId(ItemMiembro, "C");

  const modificar = (ItemMiembro) => buscarPorId(ItemMiembro, "M");

  const agregar = () => {
    setAccionABMC("A");
    setItemMiembro({
      IdMiembro: 0,
      Nombre: "",
      Apellido: "",
      Email: "",
      PhoneNumber: "",
      FechaNacimiento: "",
      MembresiaActiva: true,
    });
  };

  const imprimir = async () => {
    const miembrosResp = await miembrosService.Buscar(paginaMiembros);
    const miembros = miembrosResp.ItemsMiembros;

    const printContainer = document.createElement('div');
    printContainer.innerHTML = `
      <h1>Listado de Miembros</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>DNI</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Número de Teléfono</th>
            <th>Fecha Nacimiento</th>
            <th>Género</th>
            <th>Dirección</th>
          </tr>
        </thead>
        <tbody>
          ${miembros.map((miembro) => `
            <tr>
              <td>${miembro.IdMiembro}</td>
              <td>${miembro.DNI}</td>
              <td>${miembro.Nombre}</td>
              <td>${miembro.Apellido}</td>
              <td>${miembro.Email}</td>
              <td>${miembro.NumeroTelefono}</td>
              <td>${miembro.FechaNacimiento}</td>
              <td>${miembro.Genero}</td>
              <td>${miembro.Direccion}</td>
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

  const grabar = async (ItemMiembro) => {
    try {
      await miembrosService.Grabar(ItemMiembro);
    } catch (error) {
      modalDialogService.Alert(
        error?.response?.data?.message ?? error.toString()
      );
      return;
    }
    await fetchMiembros();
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
        Miembros <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && (
        <form>
          <div className="container-fluid">
            <BusquedaFiltrosMiembros
            {...{
              Nombre_Miembro, setNombre_Miembro,
              Apellido_Miembro, setApellido_Miembro,
              DNI_Miembro, setDNI_Miembro,
              FechaNacimiento_Miembro, setFechaNacimiento_Miembro,
              Email_Miembro, setEmail_Miembro,
              Genero_Miembro, setGenero_Miembro,
              TipoMembresia_Miembro, setTipoMembresia_Miembro,
              NumeroTelefono_Miembro, setNumeroTelefono_Miembro,
              fetchMiembros,
            }}/>
            <hr />
            <div className="row">
              <div className="col text-center botones">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => fetchMiembros(
                    paginaMiembros, 
                    tamañoPaginaMiembros, 
                    DNI_Miembro, 
                    Nombre_Miembro, 
                    Apellido_Miembro, 
                    Email_Miembro, 
                    NumeroTelefono_Miembro, 
                    FechaNacimiento_Miembro, 
                    Genero_Miembro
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

      {AccionABMC === "L" && ItemsMiembros?.length > 0 && (
        <MiembrosListado
          {...{
            TituloAccionABMC,
            Grabar: grabar,
            Volver: volver,
            AccionABMC,
            setAccionABMC,
            ItemsMiembros,
            Consultar: consultar,
            Modificar: modificar,
            Imprimir: imprimir,
            trigger,
            setTrigger,



            paginaMiembros,
            setPaginaMiembros,
            registrosTotalMiembros,
            PaginasMiembros,
            fetchMiembros,
            tamañoPaginaMiembros,
            setTamañoPaginaMiembros,


            
            PaginasMembresias,
            setPaginasMembresias,
            paginaMembresias,
            setPaginaMembresias,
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

          }}
        />
      )}

      {AccionABMC === "L" && ItemsMiembros?.length === 0 && (
        <div className="alert alert-info mensajesAlert">
          <i className="fa fa-exclamation-sign"></i>
          No se han encontrado registros...
        </div>
      )}

      {AccionABMC !== "L" && (
        <MiembrosRegistro
          {...{ 
            AccionABMC, 
            ItemMiembro, 
            Grabar: grabar, 
            Volver: volver, 
            tipoMembresia, 
            setTipoMembresia,
            fetchTipoMembresia, }}
        />
      )}
    </div>
  );
}

export default Miembros;
