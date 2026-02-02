import httpService from "./http.service";
import {config} from "../config";
const urlResource = config.urlResourceTipoMembresia;


async function Buscar(Pagina) {
  const resp = await httpService.get(urlResource, {
    params: {Pagina },
  });
  return resp.data;
}


async function BuscarPorId(Membresia) {
  console.log(Membresia)
  const resp = await httpService.get(urlResource + "/" + Membresia);
  console.log(resp);
  console.log(resp.data);                             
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


export const tipoMembresiaService = {
  Buscar,BuscarPorId,ActivarDesactivar,Suspender,Grabar
};