const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/chofer', (req, res) => { res.sendFile(path.join(__dirname, 'public', 'chofer.html')); });
app.get('/pasajero', (req, res) => { res.sendFile(path.join(__dirname, 'public', 'pasajero.html')); });
app.get('/admin', (req, res) => { res.sendFile(path.join(__dirname, 'public', 'admin.html')); });

app.get('/', (req, res) => { res.send('Servidor Remisería Atlántico OK'); });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => { console.log(`Servidor en http://localhost:${PORT}`); });