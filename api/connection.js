const waitPort = require('wait-port');
const { Client } = require('pg');

const params = {
  host: 'db', // nombre del servicio en docker-compose
  port: 5432,
  timeout: 50_000, // esperar hasta 60 segundos
};

const client = new Client({
  host: 'db',
  user: 'user',
  password: 'password',
  database: 'our_movies_db',
  port: 5432,
});


async function connect() {

  const open = await waitPort(params);

  if (!open) {
    console.error('PostgreSQL no respondió a tiempo.');
    process.exit(1);
  }


  try {
    await client.connect();
    const res = await client.query('SELECT * FROM ESTADO');
    console.log('Conexión exitos');
    console.log('Datos de la tabla ESTADO:', res.rows);
  } catch (err) {
    console.error('Error de conexión o consulta:', err);
  } finally {
    await client.end();
  }
};

connect();