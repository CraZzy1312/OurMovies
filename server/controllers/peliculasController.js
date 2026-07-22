import { readPeliculas, writePeliculas } from '../storage.js';

const ESTADOS = {
  1: 'Por ver',
  2: 'Vista',
  3: 'En proceso',
  4: 'Abandonada',
  5: 'Repetida',
};

function validate(data, peliculasExistentes, id) {
  const errores = {};

  if (!data.titulo || typeof data.titulo !== 'string' || data.titulo.trim() === '') {
    errores.titulo = 'El título es obligatorio';
  } else if (data.titulo.trim().length > 50) {
    errores.titulo = 'El título no puede exceder 50 caracteres';
  } else {
    const duplicado = peliculasExistentes.find(
      (p) => p.titulo.toLowerCase() === data.titulo.trim().toLowerCase() && p.id !== id
    );
    if (duplicado) {
      errores.titulo = 'Ya existe una película con ese título';
    }
  }

  if (!data.id_estado || !ESTADOS[data.id_estado]) {
    errores.id_estado = 'Selecciona un estado válido';
  }

  if (data.nati_pts === undefined || data.nati_pts === null || isNaN(Number(data.nati_pts))) {
    errores.nati_pts = 'La puntuación de Nati es obligatoria';
  } else {
    const val = Number(data.nati_pts);
    if (val < 0 || val > 5) {
      errores.nati_pts = 'La puntuación debe estar entre 0 y 5';
    }
  }

  if (data.emma_pts === undefined || data.emma_pts === null || isNaN(Number(data.emma_pts))) {
    errores.emma_pts = 'La puntuación de Emma es obligatoria';
  } else {
    const val = Number(data.emma_pts);
    if (val < 0 || val > 5) {
      errores.emma_pts = 'La puntuación debe estar entre 0 y 5';
    }
  }

  if (!data.comentarios || typeof data.comentarios !== 'string' || data.comentarios.trim() === '') {
    errores.comentarios = 'Los comentarios son obligatorios';
  } else if (data.comentarios.trim().length > 500) {
    errores.comentarios = 'Los comentarios no pueden exceder 500 caracteres';
  }

  return Object.keys(errores).length > 0 ? errores : null;
}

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
