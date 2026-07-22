import express from 'express';
import cors from 'cors';
import { validate, ESTADOS } from '../server/validators.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const originalUrl = req.headers['x-vercel-rewrite-original-url'] || req.headers['x-vercel-forwarded-url'];
  if (originalUrl) {
    req.url = originalUrl;
  }
  next();
});

const DATA_KEY = 'peliculas.json';

const INITIAL_DATA = [
  { id: 1, titulo: 'Spider-Man: Into the Spiderverse', id_estado: 3, estado: 'En proceso', nati_pts: 2.5, emma_pts: 3, comentarios: 'Muy larga, nos aburrimos rápido' },
  { id: 2, titulo: 'Lilo & Stitch', id_estado: 1, estado: 'Por ver', nati_pts: 0, emma_pts: 0, comentarios: 'Muy ansiosos (Nati) por verla' },
  { id: 3, titulo: 'Mickey 17', id_estado: 2, estado: 'Vista', nati_pts: 4.5, emma_pts: 5, comentarios: 'Primera salida al cine' },
  { id: 4, titulo: 'Severance', id_estado: 2, estado: 'Vista', nati_pts: 3, emma_pts: 5, comentarios: 'Nos encanta Helly (sólo a Emma)' },
  { id: 5, titulo: 'Pequeña señorita Sunshine', id_estado: 2, estado: 'Vista', nati_pts: 5, emma_pts: 4.5, comentarios: 'Para reflexionar' },
];

let cache = null;

async function getPeliculas() {
  if (cache) return cache;
  try {
    if (process.env.VERCEL) {
      const { list } = await import('@vercel/blob');
      const { blobs } = await list({ prefix: DATA_KEY });
      if (blobs.length > 0) {
        const resp = await fetch(blobs[0].url);
        cache = await resp.json();
        return cache;
      }
    }
  } catch {}
  cache = [...INITIAL_DATA.map(m => ({ ...m }))];
  return cache;
}

async function savePeliculas(data) {
  cache = data;
  if (process.env.VERCEL) {
    try {
      const { put } = await import('@vercel/blob');
      await put(DATA_KEY, JSON.stringify(data), {
        contentType: 'application/json',
        access: 'public',
      });
    } catch {}
  }
}

app.get('/api/peliculas', async (req, res) => {
  try {
    const peliculas = await getPeliculas();
    if (req.query.buscar) {
      const q = req.query.buscar.toLowerCase().trim();
      return res.json(peliculas.filter(p => p.titulo.toLowerCase().includes(q)));
    }
    res.json(peliculas);
  } catch {
    res.status(500).json({ error: 'Error al obtener películas' });
  }
});

app.get('/api/peliculas/:id', async (req, res) => {
  try {
    const peliculas = await getPeliculas();
    const p = peliculas.find(x => x.id === parseInt(req.params.id));
    if (!p) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(p);
  } catch {
    res.status(500).json({ error: 'Error al obtener la película' });
  }
});

app.post('/api/peliculas', async (req, res) => {
  try {
    const peliculas = await getPeliculas();
    const errores = validate(req.body, peliculas);
    if (errores) return res.status(400).json({ errores });

    const maxId = peliculas.reduce((m, p) => Math.max(m, p.id), 0);
    const nueva = {
      id: maxId + 1,
      titulo: req.body.titulo.trim(),
      id_estado: req.body.id_estado,
      estado: ESTADOS[req.body.id_estado],
      nati_pts: Number(req.body.nati_pts),
      emma_pts: Number(req.body.emma_pts),
      comentarios: req.body.comentarios.trim(),
    };
    peliculas.push(nueva);
    await savePeliculas(peliculas);
    res.status(201).json(nueva);
  } catch {
    res.status(500).json({ error: 'Error al crear la película' });
  }
});

app.put('/api/peliculas/:id', async (req, res) => {
  try {
    const peliculas = await getPeliculas();
    const id = parseInt(req.params.id);
    const idx = peliculas.findIndex(p => p.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Película no encontrada' });

    const errores = validate(req.body, peliculas, id);
    if (errores) return res.status(400).json({ errores });

    peliculas[idx] = {
      ...peliculas[idx],
      titulo: req.body.titulo.trim(),
      id_estado: req.body.id_estado,
      estado: ESTADOS[req.body.id_estado],
      nati_pts: Number(req.body.nati_pts),
      emma_pts: Number(req.body.emma_pts),
      comentarios: req.body.comentarios.trim(),
    };
    await savePeliculas(peliculas);
    res.json(peliculas[idx]);
  } catch {
    res.status(500).json({ error: 'Error al actualizar la película' });
  }
});

app.delete('/api/peliculas/:id', async (req, res) => {
  try {
    const peliculas = await getPeliculas();
    const id = parseInt(req.params.id);
    const idx = peliculas.findIndex(p => p.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Película no encontrada' });
    const eliminada = peliculas.splice(idx, 1)[0];
    await savePeliculas(peliculas);
    res.json(eliminada);
  } catch {
    res.status(500).json({ error: 'Error al eliminar la película' });
  }
});

export default app;
