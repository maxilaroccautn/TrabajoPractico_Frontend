import httpService from "./http.service";
import {config} from "../config";
const urlResource = config.urlResourceMiembros;
const urlResourceFiltrado = config.urlResourceMiembrosFiltrados;


async function Buscar(pagina, tamañoPagina, DNI, Nombre, Apellido, Email, NumeroTelefono, FechaNacimiento, Genero, Direccion) {
  const resp = await httpService.get(urlResourceFiltrado, {
    params: {pagina, tamañoPagina, DNI, Nombre, Apellido, Email, NumeroTelefono, FechaNacimiento, Genero, Direccion},
  });
  return resp.data;
}


async function BuscarPorId(Miembro) {
  const resp = await httpService.get(urlResource + "/" + Miembro.IdMiembro);
  return resp.data;
}


async function ActivarDesactivar(Miembro) {
  await httpService.delete(urlResource + "/" + Miembro.IdMiembro);
}

async function Suspender(item){
    await httpService.put(urlResource + "/" + item.IdMiembro, item);
}

async function Grabar(Miembro) {
  if (Miembro.IdMiembro === 0) {
    await httpService.post(urlResource, Miembro);
  } else {
    await httpService.put(urlResource + "/" + Miembro.IdMiembro, Miembro);
  }
}


export const miembrosService = {
  Buscar,BuscarPorId,ActivarDesactivar,Suspender,Grabar
};
