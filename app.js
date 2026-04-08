const express = require('express');
const app = express();
const path = require('path');
let cont = 0;
let mensajes = [];
let products = ["fent", "weed", "coke", "molly"];

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/static',express.static(path.join(__dirname, 'public')));

// Rutas
app.get('/', (req, res) => {
  cont++;
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

app.get('/count', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <link rel="stylesheet" href="/static/css/styles.css">
    </head>
    <body>
      <h1>Visitas: ${cont}</h1>
      <a href="/count">Actualizar</a>
    </body>
    </html>
  `);
});

app.get('/form', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'form.html'));
});

// 👉 RECEPCIÓN DEL FORM
app.post('/form', (req, res) => {
  const { nombre, mensaje } = req.body;

  res.send(`
    <h1>Datos recibidos</h1>
    <p>Nombre: ${nombre}</p>
    <p>Mensaje: ${mensaje}</p>
    <a href="/form">Volver</a>
  `);
});

app.get('/formPL', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'formPL.html'));
});

app.post('/formPL', (req, res) => {
  const option = req.body.opcion;

  res.send(`
    <h1>Datos recibidos</h1>
    <p>Lenguaje: ${option}</p>
    <a href="/formPL">Volver</a>
  `);
});

app.get('/formMSG', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'formMSG.html'));
});

// 👉 RECEPCIÓN DEL FORM
app.post('/formMSG', (req, res) => {
  const mensaje = req.body.msg;

  mensajes.push(mensaje);

  const lista = mensajes.map(m => `<li>${m}</li>`).join('');

  res.send(`
    <h1>Mensajes recibidos</h1>

    <ul>
      ${lista}
    </ul>

    <a href="/formMSG">Volver</a>
  `);
});

app.get('/prods', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'prods.html'));
});

app.get('/api/productos', (req, res) => {
  res.json(products);
});

app.get('/formFetch', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'formFetch.html'));
});

app.post('/api/form', (req, res) => {
  res.json({
    mensaje: `Mensaje recibido: ${req.body.mensaje}`
  });
});

app.get('/phrase', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'phrase.html'));
});

app.get('/api/phrase', (req, res) => {
  res.json({
    mensaje: `chiqui tapia boton`
  });
});


// Middleware básico para manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '¡Algo salió mal!' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
}); 