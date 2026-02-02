import httpService from "./http.service";
import { config } from "../config";
const urlResource = config.urlResourceEquipos;
const urlResourceFiltrado = config.urlResourceEquiposFiltrados;

async function Buscar(pagina, tamañoPagina, Nombre, Descripcion, FechaAdquisicion, FechaUltimoMantenimiento, Disponible) {
    const resp = await httpService.get(urlResourceFiltrado, {
        params: { pagina, tamañoPagina, Nombre, Descripcion, FechaAdquisicion, FechaUltimoMantenimiento, Disponible },
    });
    return resp.data;
}

async function BuscarPorId(Equipo) {
    const resp = await httpService.get(urlResource + "/" + Equipo.IdEquipo);
    return resp.data;
}


async function ActivarDesactivar(Equipo) {
    await httpService.delete(urlResource + "/" + Equipo.IdEquipo);
}

async function Suspender(item) {
    await httpService.put(urlResource + "/" + item.IdEquipo, item);
}

async function Grabar(Equipo) {
    if (Equipo.IdEquipo === 0) {
        await httpService.post(urlResource, Equipo);
    } else {
        await httpService.put(urlResource + "/" + Equipo.IdEquipo, Equipo);
    }
}

export const equiposService = {
    Buscar, BuscarPorId, ActivarDesactivar, Suspender, Grabar
};
