import httpService from "./http.service";
import {config} from "../config";
const urlResource = config.urlResourceInstructores;
const urlResourceFiltrado = config.urlResourceInstructoresFiltrados;


async function Buscar(pagina, tamañoPagina,DNI, Nombre, Apellido, Email, NumeroTelefono, FechaNacimiento, Genero, Direccion, Activo) {
  const resp = await httpService.get(urlResourceFiltrado, {
    params: {pagina, tamañoPagina, DNI, Nombre, Apellido, Email, NumeroTelefono, FechaNacimiento, Genero, Direccion, Activo},
  });
  return resp.data;
}


async function BuscarPorId(Instructor) {
  const resp = await httpService.get(urlResource + "/" + Instructor.IdInstructor);
  return resp.data;
}


async function ActivarDesactivar(Instructor) {
  await httpService.delete(urlResource + "/" + Instructor.IdInstructor);
}

async function Suspender(item){
  console.log(item);
    await httpService.put(urlResource + "/" + item.IdInstructor, item);
}

async function Grabar(Instructor) {
  console.log(Instructor);
  try {
    if (Instructor.IdInstructor === 0) {
      // Guardar nuevo instructor (POST)
      await httpService.post(urlResource, Instructor);
    } else {
      // Actualizar instructor existente (PUT)
      await httpService.put(`${urlResource}/${Instructor.IdInstructor}`, Instructor);
    }
  } catch (error) {
    console.error("Error al grabar/instructor:", error);
    throw error; // Lanza el error para que sea manejado por el código que llama a Grabar
  }
}

export const instructoresService = {
  Buscar,BuscarPorId,ActivarDesactivar,Suspender,Grabar
};
