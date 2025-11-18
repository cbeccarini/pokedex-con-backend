import express from 'express';
import cors from 'cors';
import mysql from 'mysql2';
//import bodyParser from 'body-parser';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // reemplaza bodyParser

// Conexión a MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'pokedex'
});

db.connect(err => {
  if (err) {
    console.error('❌ Error al conectar a MySQL:', err);
  } else {
    console.log('✅ Conectado a MySQL');
  }
});

// Endpoint para listar equipos
app.get('/api/listado', (req, res) => {
  db.query('SELECT * FROM equipos', (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json(results);
  });
});

// Endpoint para guardar equipo
app.post('/api/guardar', (req, res) => {
  const { nombre, pokemones } = req.body;

  if (!nombre || !pokemones) {
    return res.json({ success: false, message: "Datos incompletos" });
  }

  const sql = 'INSERT INTO equipos (nombre, pokemones) VALUES (?, ?)';
  db.query(sql, [nombre, JSON.stringify(pokemones)], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false });
    }
    res.json({ success: true, id: result.insertId });
  });
});

app.listen(PORT, () =>
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
);
