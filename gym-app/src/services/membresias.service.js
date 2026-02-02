import httpService from "./http.service";
import {config} from "../config";
const urlResource = config.urlResourceMembresias;
const urlResourceFiltrado = config.urlResourceMembresiasFiltrados;


async function Buscar(pagina, tamañoPagina, IdMiembro, IdTipoMembresia, FechaInicio, FechaFin, Descuento, MontoTotal, MontoFinal, FechaMin) {
  const resp = await httpService.get(urlResourceFiltrado, {
    params: {pagina, tamañoPagina, IdMiembro, IdTipoMembresia, FechaInicio, FechaFin, Descuento, MontoTotal, MontoFinal, FechaMin,  }
  });
  return resp.data;
}


async function BuscarPorId(Membresia) {
  const resp = await httpService.get(urlResource + "/" + Membresia.IdMembresia);
  return resp.data;
}


async function ActivarDesactivar(Membresia) {
  await httpService.delete(urlResource + "/" + Membresia.IdMembresia);
}

async function Suspender(Membresia){
    await httpService.put(urlResource + "/" + Membresia.IdMembresia, Membresia);
}

async function Grabar(Membresia) {
  console.log(Membresia);
  await httpService.post(urlResource, Membresia);
}


export const membresiasService = {
  Buscar,BuscarPorId,ActivarDesactivar,Suspender,Grabar
};
