import httpService from "./http.service";
import { config } from "../config";


const urlResource = config.urlResourceClases;
const urlResourceFiltrado = config.urlResourceClasesFiltrados;

async function Buscar(Pagina, tamañoPaginaClases, Descripcion_Clase, Dia_Clase, HoraInicio_Clase, HoraFin_Clase, Cupo_Clase, IdTipoMembresia_Clase) {
  console.log('Soy Pagina')
  console.log(Pagina)
async function Buscar(pagina, tamañoPagina) {
  try {
    const resp = await httpService.get(urlResourceFiltrado, {
      params: { 
        pagina, 
        tamañoPagina,
      },
    });
    return resp.data;
  } catch (error) {
    console.error('Error en Buscar:', error);
    throw error;
  }
}

async function BuscarPorId(Clase) {
  try {
    const resp = await httpService.get(`${urlResource}/${Clase.IdClase}`);
    return resp.data;
  } catch (error) {
    console.error('Error en BuscarPorId:', error);
    throw error;
  }
}

async function ActivarDesactivar(Clase) {
  try {
    await httpService.delete(`${urlResource}/${Clase.IdClase}`);
  } catch (error) {
    console.error('Error en ActivarDesactivar:', error);
    throw error;
  }
}

async function Suspender(item) {
  try {
    await httpService.put(`${urlResource}/${item.IdClase}`, item);
  } catch (error) {
    console.error('Error en Suspender:', error);
    throw error;
  }
}

async function Grabar(Clase) {
  try {
    if (Clase.IdClase === 0) {
      await httpService.post(urlResource, Clase);
    } else {
      await httpService.put(`${urlResource}/${Clase.IdClase}`, Clase);
    }
  } catch (error) {
    console.error('Error en Grabar:', error);
    throw error;
  }
}
};

export const clasesService = {
  Buscar,
  BuscarPorId,
  ActivarDesactivar,
  Suspender,
  Grabar
};
