import React, { createContext, useState, useEffect } from 'react';
import { miembrosService } from "../services/miembros.service";
import { membresiasService } from "../services/membresias.service";
import { instructoresService } from "../services/instructores.service";
import { tipoMembresiaService } from "../services/tipoMembresia.service.js";
import { equiposService } from "../services/equipos.service";
import { proveedoresService } from "../services/proveedores.service.js";
import { clasesService } from "../services/clases.service";
import modalDialogService from "../services/modalDialog.service";

export const GymContext = createContext();

export const GymManager = ({ children }) => {{

  const TituloAccionABMC = {
    A: "(Agregar)",
    B: "(Eliminar)",
    M: "(Modificar)",
    C: "(Consultar)",
    L: "(Listado)",
  };
  const [AccionABMC, setAccionABMC] = useState("L");
  const [trigger, setTrigger] = useState(false);

  const Volver = () => {
    setAccionABMC("L");
  }

  /* 
    TODOs: Miembros
  */
  const [PaginasMiembros, setPaginasMiembros] = useState([]);
  const [paginaMiembros, setPaginaMiembros] = useState(1);
  const [registrosTotalMiembros, setRegistrosTotalMiembros] = useState(0);
  const [ItemsMiembros, setItemsMiembros] = useState([]);
  const [ItemMiembro, setItemMiembro] = useState(null);
  const [tamañoPaginaMiembros, setTamañoPaginaMiembros] = useState(10);
  const [tamañoPaginaMembresias, setTamañoPaginaMembresias] = useState(10);
  const [Nombre_Miembro, setNombre_Miembro] = useState("");
  const [Apellido_Miembro, setApellido_Miembro] = useState("");
  const [DNI_Miembro, setDNI_Miembro] = useState(null);
  const [FechaNacimiento_Miembro, setFechaNacimiento_Miembro] = useState("");
  const [Email_Miembro, setEmail_Miembro] = useState("");
  const [Genero_Miembro, setGenero_Miembro] = useState("");
  const [TipoMembresia_Miembro, setTipoMembresia_Miembro] = useState(null);
  const [NumeroTelefono_Miembro, setNumeroTelefono_Miembro] = useState("");
  
  const fetchMiembros = async(_pagina) => {
    if (_pagina && _pagina !== paginaMiembros) {
      setPaginaMiembros(_pagina);
    } else {
      _pagina = paginaMiembros;
    }
    modalDialogService.BloquearPantalla(true);
    const data = await miembrosService.Buscar(
      _pagina, 
      tamañoPaginaMiembros, 
      DNI_Miembro, 
      Nombre_Miembro, 
      Apellido_Miembro, 
      Email_Miembro, 
      NumeroTelefono_Miembro, 
      FechaNacimiento_Miembro, 
      Genero_Miembro
    );
    modalDialogService.BloquearPantalla(false);
    setItemsMiembros(data.Items);
    setRegistrosTotalMiembros(data.RegistrosTotal);

    const arrPaginas = [];
    for (let i = 1; i <= Math.ceil(data.RegistrosTotal / tamañoPaginaMiembros); i++) {
      arrPaginas.push(i);
    }
    setPaginasMiembros(arrPaginas);
  }

  /* 
    TODOs: Membresias
  */
    const [PaginasMembresias, setPaginasMembresias] = useState([]);
    const [paginaMembresias, setPaginaMembresias] = useState(1);
    const [registrosTotalMembresias, setRegistrosTotalMembresias] = useState(0);
    const [ItemsMembresias, setItemsMembresias] = useState([]);
    const [ItemMembresia, setItemMembresia] = useState(null);
    const [miembroObservado, setMiembroObservado] = useState("")
  
  const fetchMembresias = async(_pagina) => {
    if (_pagina && _pagina !== paginaMembresias) {
      setPaginaMembresias(_pagina);
    } else {
      _pagina = paginaMembresias;
    }
    modalDialogService.BloquearPantalla(true);
    const data = await membresiasService.Buscar(_pagina, tamañoPaginaMembresias, miembroObservado.IdMiembro);
    modalDialogService.BloquearPantalla(false);
    setItemsMembresias(data.Items);
    setRegistrosTotalMembresias(data.RegistrosTotal);

    const arrPaginas = [];
    for (let i = 1; i <= Math.ceil(data.RegistrosTotal / tamañoPaginaMembresias); i++) {
      arrPaginas.push(i);
    }
    setPaginasMembresias(arrPaginas);
  }

  const GrabarMembresia = async(ItemMembresia) => {
    try {
      await membresiasService.Grabar(ItemMembresia);
    } catch (error) {
      modalDialogService.Alert(
        error?.response?.data?.message ?? error.toString()
      );
      return;
    }
    await fetchMembresias();
    setTrigger(false);

    modalDialogService.Alert(
      "Registro agregado correctamente."
    );
  }
  
   /* 
    TODOs: Instructores
  */
    const [PaginasInstructores, setPaginasInstructores] = useState([]);
    const [paginaInstructores, setPaginaInstructores] = useState(1);
    const [registrosTotalInstructores, setRegistrosTotalInstructores] = useState(0);
    const [ItemsInstructores, setItemsInstructores] = useState([]);
    const [ItemInstructor, setItemInstructor] = useState(null);
    const [tamañoPaginaInstructores, setTamañoPaginaInstructores] = useState(10);
    const [Nombre_Instructor, setNombre_Instructor] = useState("");
    const [Apellido_Instructor, setApellido_Instructor] = useState("");
    const [DNI_Instructor, setDNI_Instructor] = useState(null);
    const [FechaNacimiento_Instructor, setFechaNacimiento_Instructor] = useState("");
    const [Email_Instructor, setEmail_Instructor] = useState("");
    const [Genero_Instructor, setGenero_Instructor] = useState("");
    const [NumeroTelefono_Instructor, setNumeroTelefono_Instructor] = useState("");
    const [Activo_Instructor, setActivo_Instructor] = useState("");
  
    
    const fetchInstructores = async(_pagina) => {
      if (_pagina && _pagina !== paginaInstructores) {
        setPaginaInstructores(_pagina);
      } else {
        _pagina = paginaInstructores;
      }
      modalDialogService.BloquearPantalla(true);
      const data = await instructoresService.Buscar(
        _pagina, 
        tamañoPaginaInstructores,
        DNI_Instructor, 
        Nombre_Instructor, 
        Apellido_Instructor, 
        Email_Instructor, 
        NumeroTelefono_Instructor, 
        FechaNacimiento_Instructor, 
        Genero_Instructor,
        Activo_Instructor,
      );
      modalDialogService.BloquearPantalla(false);
      setItemsInstructores(data.Items);
      setRegistrosTotalInstructores(data.RegistrosTotal);
  
      const arrPaginas = [];
      for (let i = 1; i <= Math.ceil(data.RegistrosTotal / tamañoPaginaInstructores); i++) {
        arrPaginas.push(i);
      }
      setPaginasInstructores(arrPaginas);
    }

    /* 
      TODOs: Equipos
    */
    const [PaginasEquipos, setPaginasEquipos] = useState([]);
    const [paginaEquipos, setPaginaEquipos] = useState(1);
    const [registrosTotalEquipos, setRegistrosTotalEquipos] = useState(0);
    const [ItemsEquipos, setItemsEquipos] = useState([]);
    const [ItemEquipo, setItemEquipo] = useState(null);
    const [tamañoPaginaEquipos, setTamañoPaginaEquipos] = useState(10);
    const [tamañoPaginaProveedores, setTamañoPaginaProveedores] = useState(10);
    const [Nombre_Equipo, setNombre_Equipo] = useState("");
    const [Descripcion_Equipo, setDescripcion_Equipo] = useState("");
    const [FechaAdquisicion_Equipo, setFechaAdquisicion_Equipo] = useState("");
    const [FechaUltimoMantenimiento_Equipo, setFechaUltimoMantenimiento_Equipo] = useState("");
    const [Disponible_Equipo, setDisponible_Equipo] = useState("");
    const [Tipo_Equipo, setTipo_Equipo] = useState(null);
    
    const fetchEquipos = async(_pagina) => {
      if (_pagina && _pagina !== paginaEquipos) {
        setPaginaEquipos(_pagina);
      } else {
        _pagina = paginaEquipos;
      }
      modalDialogService.BloquearPantalla(true);
      const data = await equiposService.Buscar(
        _pagina, 
        tamañoPaginaEquipos, 
        FechaAdquisicion_Equipo, 
        Nombre_Equipo, 
        Descripcion_Equipo, 
        FechaUltimoMantenimiento_Equipo, 
        Disponible_Equipo
      );
      modalDialogService.BloquearPantalla(false);
      setItemsEquipos(data.Items);
      setRegistrosTotalEquipos(data.RegistrosTotal);
  
      const arrPaginas = [];
      for (let i = 1; i <= Math.ceil(data.RegistrosTotal / tamañoPaginaEquipos); i++) {
        arrPaginas.push(i);
      }
      setPaginasEquipos(arrPaginas);
    }
  
    /* 
      TODOs: Proveedores
    */
      const [PaginasProveedores, setPaginasProveedores] = useState([]);
      const [paginaProveedores, setPaginaProveedores] = useState(1);
      const [registrosTotalProveedores, setRegistrosTotalProveedores] = useState(0);
      const [ItemsProveedores, setItemsProveedores] = useState([]);
      const [ItemProveedor, setItemProveedor] = useState(null);
      const [equipoObservado, setEquipoObservado] = useState("")
    
    const fetchProveedores = async(_pagina) => {
      if (_pagina && _pagina !== paginaProveedores) {
        setPaginaProveedores(_pagina);
      } else {
        _pagina = paginaProveedores;
      }
      modalDialogService.BloquearPantalla(true);
      const data = await proveedoresService.Buscar(_pagina, tamañoPaginaProveedores, equipoObservado.IdEquipo);
      modalDialogService.BloquearPantalla(false);
      setItemsProveedores(data.Items);
      setRegistrosTotalProveedores(data.RegistrosTotal);
  
      const arrPaginas = [];
      for (let i = 1; i <= Math.ceil(data.RegistrosTotal / tamañoPaginaProveedores); i++) {
        arrPaginas.push(i);
      }
      setPaginasProveedores(arrPaginas);
    }

  /*
    TODOs: tipoMembresia
  */

  const [tipoMembresia, setTipoMembresia] = useState([]);
  const [Membresia, setMembresia] = useState(0);

  const fetchTipoMembresia = async() => {
    modalDialogService.BloquearPantalla(true);
    const data = await tipoMembresiaService.Buscar();
    modalDialogService.BloquearPantalla(false);
    setTipoMembresia(data);
  }

 

    /* 
    TODOs: Clases
    */
    const [PaginasClases, setPaginasClases] = useState([]);
    const [paginaClases, setPaginaClases] = useState(1);
    const [registrosTotalClases, setRegistrosTotalClases] = useState(0);
    const [ItemsClases, setItemsClases] = useState([]);
    const [ItemClase, setItemClase] = useState(null);
    const [tamañoPaginaClases, setTamañoPaginaClases] = useState(10);
    const [Descripcion_Clase, setDescripcion_Clase] = useState("");
    const [Dia_Clase, setDia_Clase] = useState("");
    const [HoraInicio_Clase, setHoraInicio_Clase] = useState("");
    const [HoraFin_Clase, setHoraFin_Clase] = useState("");
    const [Cupo_Clase, setCupo_Clase] = useState("");
    const [IdTipoMembresia_Clase, setIdTipoMembresia_Clase] = useState("");
  
    
    const fetchClases = async(_pagina) => {
      console.log('_pagina');
      console.log(_pagina);
      if (_pagina && _pagina !== paginaClases) {
        setPaginaClases(_pagina);
      } else {
        _pagina = paginaClases;
      }
      modalDialogService.BloquearPantalla(true);
      const data = await clasesService.Buscar(
        _pagina, 
        tamañoPaginaClases,
      )

      modalDialogService.BloquearPantalla(false);
      setItemsClases(data);
      setRegistrosTotalClases(data.RegistrosTotal);
  
      const arrPaginas = [];
      for (let i = 1; i <= Math.ceil(data.RegistrosTotal / tamañoPaginaClases); i++) {
        arrPaginas.push(i);
      }
      setPaginasClases(arrPaginas);
      console.log(PaginasClases);
    };
    }

    useEffect(() => { 
      fetchMiembros();
      fetchMembresias();
      fetchInstructores();
      fetchClases();
      fetchEquipos();
      fetchProveedores();
      fetchTipoMembresia();
    }, []);


  return (
    <GymContext.Provider value={{

      /* 
      TODOs: General
      */
      TituloAccionABMC,
      AccionABMC, 
      setAccionABMC,
      trigger,
      setTrigger,
      

      /* 
      TODOs: Miembros
      */
      ItemMiembro, setItemMiembro,
      ItemsMiembros, setItemsMiembros,
      PaginasMiembros, setPaginasMiembros,
      paginaMiembros, setPaginaMiembros,
      registrosTotalMiembros, setRegistrosTotalMiembros,
      tamañoPaginaMiembros, setTamañoPaginaMiembros,
      Nombre_Miembro, setNombre_Miembro,
      Apellido_Miembro, setApellido_Miembro,
      DNI_Miembro, setDNI_Miembro,
      FechaNacimiento_Miembro, setFechaNacimiento_Miembro,
      Email_Miembro, setEmail_Miembro,
      Genero_Miembro, setGenero_Miembro,
      TipoMembresia_Miembro, setTipoMembresia_Miembro,
      NumeroTelefono_Miembro, setNumeroTelefono_Miembro,
      fetchMiembros,


      
      /*  
      TODOs: Membresias
      */
      PaginasMembresias, setPaginasMembresias, 
      paginaMembresias, setPaginaMembresias, 
      registrosTotalMembresias, setRegistrosTotalMembresias, 
      ItemsMembresias, setItemsMembresias, 
      ItemMembresia, setItemMembresia,
      tamañoPaginaMembresias, setTamañoPaginaMembresias,
      miembroObservado, setMiembroObservado,
      fetchMembresias,
      GrabarMembresia,

    
      /* 
      TODOs: Instructores
      */
      ItemInstructor, setItemInstructor,
      ItemsInstructores, setItemsInstructores,
      PaginasInstructores, setPaginasInstructores,
      paginaInstructores, setPaginaInstructores,
      tamañoPaginaInstructores, setTamañoPaginaInstructores,
      registrosTotalInstructores, setRegistrosTotalInstructores,

      DNI_Instructor, setDNI_Instructor,
      Nombre_Instructor, setNombre_Instructor,
      Apellido_Instructor, setApellido_Instructor,
      Email_Instructor, setEmail_Instructor,
      NumeroTelefono_Instructor, setNumeroTelefono_Instructor,
      FechaNacimiento_Instructor, setFechaNacimiento_Instructor,
      Genero_Instructor, setGenero_Instructor,

      fetchInstructores,
      

      /* 
      TODOs: Clases
      */
      ItemClase, setItemClase,
      ItemsClases, setItemsClases,
      PaginasClases, setPaginasClases,
      paginaClases, setPaginaClases,
      registrosTotalClases, setRegistrosTotalClases,
      tamañoPaginaClases, setTamañoPaginaClases,
      Descripcion_Clase, setDescripcion_Clase,
      Dia_Clase, setDia_Clase,
      HoraInicio_Clase, setHoraInicio_Clase,
      HoraFin_Clase, setHoraFin_Clase,
      Cupo_Clase, setCupo_Clase,
      IdTipoMembresia_Clase, setIdTipoMembresia_Clase,
      fetchClases,

       /* 
      TODOs: tipoMembresia
      */
      tipoMembresia, 
      setTipoMembresia,
      fetchTipoMembresia,


          /* 
      TODOs: Equipos
      */
      ItemEquipo, setItemEquipo,
      ItemsEquipos, setItemsEquipos,
      PaginasEquipos, setPaginasEquipos,
      paginaEquipos, setPaginaEquipos,
      registrosTotalEquipos, setRegistrosTotalEquipos,
      tamañoPaginaEquipos, setTamañoPaginaEquipos,
      Nombre_Equipo, setNombre_Equipo,
      Descripcion_Equipo, setDescripcion_Equipo,
      FechaAdquisicion_Equipo, setFechaAdquisicion_Equipo,
      FechaUltimoMantenimiento_Equipo, setFechaUltimoMantenimiento_Equipo,
      Disponible_Equipo, setDisponible_Equipo,
      Tipo_Equipo, setTipo_Equipo,
      fetchEquipos,


      
      /* 
      TODOs: Proveedores
      */
      PaginasProveedores, setPaginasProveedores, 
      paginaProveedores, setPaginaProveedores, 
      registrosTotalProveedores, setRegistrosTotalProveedores, 
      ItemsProveedores, setItemsProveedores, 
      ItemProveedor, setItemProveedor,
      tamañoPaginaProveedores, setTamañoPaginaProveedores,
      equipoObservado, setEquipoObservado,
      fetchProveedores,
      //GrabarProveedor,
    }}>
      {children}
    </GymContext.Provider>
  );
};