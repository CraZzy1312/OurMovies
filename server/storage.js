import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, 'data', 'peliculas.json');

export async function readPeliculas() {
  if (process.env.VERCEL) {
    const { list } = await import('@vercel/blob');
    const { blobs } = await list({ prefix: 'peliculas.json' });
    if (blobs.length === 0) return [];
    const resp = await fetch(blobs[0].url);
    return resp.json();
  }

  try {
    const data = await fs.readFile(DATA_PATH, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function writePeliculas(peliculas) {
  if (process.env.VERCEL) {
    const { put } = await import('@vercel/blob');
    await put('peliculas.json', JSON.stringify(peliculas, null, 2), {
      contentType: 'application/json',
      access: 'public',
    });
    return;
  }

  await fs.writeFile(DATA_PATH, JSON.stringify(peliculas, null, 2), 'utf-8');
}
