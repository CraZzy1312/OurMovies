import { readPeliculas, writePeliculas } from '../storage.js';
import { validate, ESTADOS } from '../validators.js';

export async function getAll() {
  return await readPeliculas();
}

export async function getById(id) {
  const peliculas = await readPeliculas();
  return peliculas.find((p) => p.id === id) || null;
}

export async function create(data) {
  const peliculas = await readPeliculas();
  const errores = validate(data, peliculas);
  if (errores) return { errores };

  const maxId = peliculas.reduce((max, p) => Math.max(max, p.id), 0);
  const nueva = {
    id: maxId + 1,
    titulo: data.titulo.trim(),
    id_estado: data.id_estado,
    estado: ESTADOS[data.id_estado],
    nati_pts: Number(data.nati_pts),
    emma_pts: Number(data.emma_pts),
    comentarios: data.comentarios.trim(),
  };

  peliculas.push(nueva);
  await writePeliculas(peliculas);
  return { pelicula: nueva };
}

export async function update(id, data) {
  const peliculas = await readPeliculas();
  const index = peliculas.findIndex((p) => p.id === id);
  if (index === -1) return { error: 'Película no encontrada', status: 404 };

  const errores = validate(data, peliculas, id);
  if (errores) return { errores };

  peliculas[index] = {
    ...peliculas[index],
    titulo: data.titulo.trim(),
    id_estado: data.id_estado,
    estado: ESTADOS[data.id_estado],
    nati_pts: Number(data.nati_pts),
    emma_pts: Number(data.emma_pts),
    comentarios: data.comentarios.trim(),
  };

  await writePeliculas(peliculas);
  return { pelicula: peliculas[index] };
}

export async function remove(id) {
  const peliculas = await readPeliculas();
  const index = peliculas.findIndex((p) => p.id === id);
  if (index === -1) return { error: 'Película no encontrada', status: 404 };

  const eliminada = peliculas.splice(index, 1)[0];
  await writePeliculas(peliculas);
  return { pelicula: eliminada };
}

export async function search(query) {
  const peliculas = await readPeliculas();
  if (!query || query.trim() === '') return peliculas;
  const q = query.toLowerCase().trim();
  return peliculas.filter((p) => p.titulo.toLowerCase().includes(q));
}
