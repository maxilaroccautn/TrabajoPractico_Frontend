import React, { useState, useEffect, useContext } from "react";
import InstructoresListado from "./InstructoresListado";
import InstructoresRegistro from "./InstructoresRegistro";
import BusquedaFiltrosInstructores from "./InstructoresBuscar"
import { instructoresService } from "../../services/instructores.service";
import modalDialogService from "../../services/modalDialog.service";
import { GymContext } from '../GymManager';

function Instructores() {
  const {
    ItemInstructor, setItemInstructor,
    ItemsInstructores, setItemsInstructores,

    Nombre_Instructor, setNombre_Instructor,
    Apellido_Instructor, setApellido_Instructor,
    DNI_Instructor, setDNI_Instructor,
    FechaNacimiento_Instructor, setFechaNacimiento_Instructor,
    Email_Instructor, setEmail_Instructor,
    Genero_Instructor, setGenero_Instructor,
    NumeroTelefono_Instructor, setNumeroTelefono_Instructor,
              

    PaginasInstructores, setPaginasInstructores,
    paginaInstructores, setPaginaInstructores,
    registrosTotalInstructores, setRegistrosTotalInstructores,
    tamañoPaginaInstructores, setTamañoPaginaInstructores,

    fetchInstructores,
    trigger, setTrigger,
    
    TituloAccionABMC,
    AccionABMC,
    setAccionABMC,
  } = useContext(GymContext);

  //const [nombreApellido, setNombreApellido] = useState("");

  useEffect(() => {
    setItemsInstructores(ItemsInstructores);
  }, [ItemsInstructores, setItemsInstructores]);

  const buscarPorId = async (ItemInstructor, accionABMC) => {
    const data = await instructoresService.BuscarPorId(ItemInstructor);
    setItemInstructor(data);
    setAccionABMC(accionABMC);
  };

  const consultar = (ItemInstructor) => buscarPorId(ItemInstructor, "C");

  const modificar = (ItemInstructor) => buscarPorId(ItemInstructor, "M");

  const suspender = async (ItemInstructorBoton) => {
    console.log("soy la llegada")
    console.log(ItemInstructorBoton.Activo);
    modalDialogService.Confirm(
      `¿Está seguro que quiere ${ItemInstructorBoton.Activo ? "reincorporar" : "suspender"} al instructor?`,
      undefined,
      undefined,
      undefined,
      async () => {
        console.log(!ItemInstructorBoton.Activo);
        ItemInstructorBoton.Activo = !ItemInstructorBoton.Activo;
        await instructoresService.Suspender(ItemInstructorBoton);
        await fetchInstructores();
      }
    );
  };

  const agregar = () => {
    setAccionABMC("A");
    setItemInstructor({
      IdInstructor: 0,
      DNI: "",
      Nombre: "",
      Apellido: "",
      Email: "",
      NumeroTelefono: "",
      FechaNacimiento: "",
      Genero: "",
      Direccion: "",
      Activo: true,
    });
  }; 

  const imprimir = async () => {
    const instructoresResp = await instructoresService.Buscar(paginaInstructores);
    const instructores = instructoresResp.ItemsInstructores;

    const printContainer = document.createElement('div');
    printContainer.innerHTML = `
      <h1>Listado de Instructores</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>DNI</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Numero de Teléfono</th>
            <th>FechaNacimiento</th>
            <th>Genero</th>
            <th>direccion</th>
            <th>Activo</th>
          </tr>
        </thead>
        <tbody>
          ${instructores.map((instructor) => `
            <tr>
              <td>${instructor.IdInstructor}</td>
              <td>${instructor.DNI}</td>
              <td>${instructor.Nombre}</td>
              <td>${instructor.Apellido}</td>
              <td>${instructor.Email}</td>
              <td>${instructor.NumeroTelefono}</td>
              <td>${instructor.FechaNacimiento}</td>
              <td>${instructor.Genero}</td>
              <td>${instructor.Direccion}</td>
              <td>${instructor.Activo}</td>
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
      "¿Está seguro que quiere dar de baja al intructor?",
      undefined,
      undefined,
      undefined,
      async () => {
        await instructoresService.ActivarDesactivar(item);
        await fetchInstructores();
      }
    );
  };

  const grabar = async (ItemInstructor) => {
  console.log("soy item instructor grabar arriba");
  console.log(ItemInstructor);
    try {
      await instructoresService.Grabar(ItemInstructor);
    } catch (error) {
      modalDialogService.Alert(
        error?.response?.data?.message ?? error.toString()
      );
      return;
    }
    await fetchInstructores();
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
        Instructores <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && (
        <form>
          <div className="container-fluid">
            <BusquedaFiltrosInstructores
            {...{
              Nombre_Instructor, setNombre_Instructor,
              Apellido_Instructor, setApellido_Instructor,
              DNI_Instructor, setDNI_Instructor,
              FechaNacimiento_Instructor, setFechaNacimiento_Instructor,
              Email_Instructor, setEmail_Instructor,
              Genero_Instructor, setGenero_Instructor,
              NumeroTelefono_Instructor, setNumeroTelefono_Instructor,
              fetchInstructores,
            }}/>
            <hr />
            <div className="row">
              <div className="col text-center botones">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => fetchInstructores(
                    paginaInstructores, 
                    tamañoPaginaInstructores, 
                    DNI_Instructor, 
                    Nombre_Instructor, 
                    Apellido_Instructor, 
                    Email_Instructor, 
                    NumeroTelefono_Instructor, 
                    FechaNacimiento_Instructor, 
                    Genero_Instructor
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

      {AccionABMC === "L" && ItemsInstructores?.length > 0 && (
        
        <InstructoresListado
          {...{
            TituloAccionABMC,
            Grabar: grabar,
            Volver: volver,
            AccionABMC,
            setAccionABMC,
            ItemsInstructores,
            Suspender: suspender,
            Consultar: consultar,
            Modificar: modificar,
            ActivarDesactivar: activarDesactivar,
            Imprimir: imprimir,
            
            PaginasInstructores, setPaginasInstructores,
            paginaInstructores, setPaginaInstructores,
            registrosTotalInstructores, setRegistrosTotalInstructores,
            tamañoPaginaInstructores,
            fetchInstructores, setTamañoPaginaInstructores,

            trigger,
            setTrigger,
          }}
        />
      )}

      {AccionABMC === "L" && ItemsInstructores?.length === 0 && (
        <div className="alert alert-info mensajesAlert">
          <i className="fa fa-exclamation-sign"></i>
          No se han encontrado registros...
        </div>
      )}

      {AccionABMC !== "L" && (
        <InstructoresRegistro
          {...{ AccionABMC, ItemInstructor, Grabar: grabar, Volver: volver }}
        />
      )}
    </div>
  );
}

export default Instructores;
