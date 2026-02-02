import httpService from "./http.service";
import {config} from "../config";
const urlResource = config.urlResourceMiembros;
const urlResourceFiltrado = config.urlResourceMiembrosFiltrados;


async function Buscar(NombreApellido, Pagina) {
  const nombreApellidoLower = NombreApellido.toLowerCase().replace(/\s+/g, '');
  const resp = await httpService.get(urlResourceFiltrado, {
    params: { nombreApellidoLower, Pagina },
  });
  return resp.data;
}


async function BuscarPorId(Miembro) {
  const resp = await httpService.get(urlResource + "/" + Miembro.IdMiembros);
  return resp.data;
}


async function ActivarDesactivar(Miembro) {
  await httpService.delete(urlResource + "/" + Miembro.IdMiembros);
}

async function Suspender(item){
    await httpService.put(urlResource + "/" + item.IdMiembros, item);
}

async function Grabar(Miembro) {
  if (Miembro.IdMiembros === 0) {
    await httpService.post(urlResource, Miembro);
  } else {
    await httpService.put(urlResource + "/" + Miembro.IdMiembros, Miembro);
  }
}


export const inscripcionesService = {
  Buscar,BuscarPorId,ActivarDesactivar,Suspender,Grabar
};
