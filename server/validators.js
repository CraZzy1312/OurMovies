const ESTADOS = {
  1: 'Por ver', 2: 'Vista', 3: 'En proceso',
  4: 'Abandonada', 5: 'Repetida',
};

export function validate(data, existentes, id) {
  const errores = {};

  if (!data.titulo || typeof data.titulo !== 'string' || data.titulo.trim() === '') {
    errores.titulo = 'El título es obligatorio';
  } else if (data.titulo.trim().length > 50) {
    errores.titulo = 'El título no puede exceder 50 caracteres';
  } else {
    const dup = existentes.find(
      (p) => p.titulo.toLowerCase() === data.titulo.trim().toLowerCase() && p.id !== id
    );
    if (dup) errores.titulo = 'Ya existe una película con ese título';
  }

  if (!data.id_estado || !ESTADOS[data.id_estado]) {
    errores.id_estado = 'Selecciona un estado válido';
  }

  if (data.nati_pts === undefined || data.nati_pts === null || isNaN(Number(data.nati_pts))) {
    errores.nati_pts = 'La puntuación de Nati es obligatoria';
  } else if (Number(data.nati_pts) < 0 || Number(data.nati_pts) > 5) {
    errores.nati_pts = 'La puntuación debe estar entre 0 y 5';
  }

  if (data.emma_pts === undefined || data.emma_pts === null || isNaN(Number(data.emma_pts))) {
    errores.emma_pts = 'La puntuación de Emma es obligatoria';
  } else if (Number(data.emma_pts) < 0 || Number(data.emma_pts) > 5) {
    errores.emma_pts = 'La puntuación debe estar entre 0 y 5';
  }

  if (!data.comentarios || typeof data.comentarios !== 'string' || data.comentarios.trim() === '') {
    errores.comentarios = 'Los comentarios son obligatorios';
  } else if (data.comentarios.trim().length > 500) {
    errores.comentarios = 'Los comentarios no pueden exceder 500 caracteres';
  }

  return Object.keys(errores).length > 0 ? errores : null;
}

export { ESTADOS };
