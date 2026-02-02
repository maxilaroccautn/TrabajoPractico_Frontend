import httpService from "./http.service";
import {config} from "../config";
const urlResource = config.urlResourceProveedores;
const urlResourceFiltrado = config.urlResourceProveedoresFiltrados;


async function Buscar(pagina, tamañoPagina, IdProveedor, Nombre, Numero, NumeroTelefono, Direccion) {
  const resp = await httpService.get(urlResourceFiltrado, {
    params: {pagina, tamañoPagina, IdProveedor, Nombre, NumeroTelefono, Direccion}
  });
  return resp.data;
}


async function BuscarPorId(Proveedor) {
  const resp = await httpService.get(urlResource + "/" + Proveedor.IdProveedor);
  return resp.data;
}


async function ActivarDesactivar(Proveedor) {
  await httpService.delete(urlResource + "/" + Proveedor.IdProveedor);
}

async function Suspender(Proveedor){
    await httpService.put(urlResource + "/" + Proveedor.IdProveedor, Proveedor);
}

async function Grabar(Proveedor) {
  console.log(Proveedor);
  await httpService.post(urlResource, Proveedor);
}


export const proveedoresService = {
  Buscar,BuscarPorId,ActivarDesactivar,Suspender,Grabar
};
