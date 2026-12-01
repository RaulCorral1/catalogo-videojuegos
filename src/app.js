const express = require('express');
const cors = require('cors');
const videojuegoRoutes = require(`./route/videojuegoRoutes`);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(`/`, videojuegoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:` + PORT);
});
