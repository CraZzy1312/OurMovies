import express from 'express';
import cors from 'cors';
import {
  getAll,
  getById,
  create,
  update,
  remove,
  search,
} from './controllers/peliculasController.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const originalUrl = req.headers['x-vercel-rewrite-original-url'];
  if (originalUrl) {
    req.url = originalUrl;
  }
  next();
});

app.get('/api/peliculas', async (req, res) => {
  try {
    if (req.query.buscar) {
      const result = await search(req.query.buscar);
      return res.json(result);
    }
    const peliculas = await getAll();
    res.json(peliculas);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener películas' });
  }
});

app.get('/api/peliculas/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const pelicula = await getById(id);
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(pelicula);
  } catch {
    res.status(500).json({ error: 'Error al obtener la película' });
  }
});

app.post('/api/peliculas', async (req, res) => {
  try {
    const result = await create(req.body);
    if (result.errores) return res.status(400).json({ errores: result.errores });
    res.status(201).json(result.pelicula);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear la película' });
  }
});

app.put('/api/peliculas/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const result = await update(id, req.body);
    if (result.error) return res.status(result.status).json({ error: result.error });
    if (result.errores) return res.status(400).json({ errores: result.errores });
    res.json(result.pelicula);
  } catch {
    res.status(500).json({ error: 'Error al actualizar la película' });
  }
});

app.delete('/api/peliculas/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const result = await remove(id);
    if (result.error) return res.status(result.status).json({ error: result.error });
    res.json(result.pelicula);
  } catch {
    res.status(500).json({ error: 'Error al eliminar la película' });
  }
});

const PORT = process.env.PORT || 3001;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

export default app;
