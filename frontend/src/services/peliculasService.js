const API = '/api/peliculas';

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.json();
    if (body.errores) throw body.errores;
    throw new Error(body.error || 'Error del servidor');
  }
  return res.json();
}

export async function getPeliculas() {
  const res = await fetch(API);
  return handleResponse(res);
}

export async function getPeliculaById(id) {
  const res = await fetch(`${API}/${id}`);
  return handleResponse(res);
}

export async function createPelicula(data) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updatePelicula(id, data) {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function deletePelicula(id) {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  return handleResponse(res);
}

export async function searchPeliculas(query) {
  const res = await fetch(`${API}?buscar=${encodeURIComponent(query)}`);
  return handleResponse(res);
}
