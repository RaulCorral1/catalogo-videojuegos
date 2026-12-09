const express = require('express');
const cors = require('cors');
const videojuegoRoutes = require(`./route/videojuegoRoutes`);
const plataformasRoutes = require(`./route/plataformasRoutes`);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(`/`, videojuegoRoutes);
app.use(`/`, plataformasRoutes);

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:` + PORT);
});
