const urlServidor = "http://localhost:4000"

const urlResourceMiembrosFiltrados = urlServidor + '/api/miembros/filtrar';
const urlResourceMiembros = urlServidor + '/api/miembros';
const urlResourceMembresias = urlServidor + '/api/membresias'
const urlResourceMembresiasFiltrados = urlServidor + '/api/membresias/filtrar'
const urlResourceInstructores = urlServidor + '/api/instructores';
const urlResourceInstructoresFiltrados = urlServidor + '/api/instructores/filtrar';
const urlResourceEquipos = urlServidor + '/api/equipos';
const urlResourceEquiposFiltrados = urlServidor + '/api/equipos/filtrar';
const urlResourceTipoEquipo = urlServidor + '/api/tiposEquipos';
const urlResourceClasesFiltrados = urlServidor + '/api/clases/filtrar';
const urlResourceClases = urlServidor + '/api/clases';
const urlResourceTipoMembresia = urlServidor + '/api/tiposMembresias';
const urlResourceProveedores = urlServidor + '/api/proveedores';
const urlResourceProveedoresFiltrados = urlServidor + '/api/proveedores/filtrar';


export const config = {
    urlServidor,
    urlResourceMiembros,
    urlResourceMiembrosFiltrados,
    urlResourceInstructores,
    urlResourceInstructoresFiltrados,
    urlResourceMembresias,
    urlResourceMembresiasFiltrados,
    urlResourceTipoMembresia,
    urlResourceEquipos,
    urlResourceEquiposFiltrados,
    urlResourceTipoEquipo,
    urlResourceClases,
    urlResourceClasesFiltrados,
    urlResourceProveedores,
    urlResourceProveedoresFiltrados
}