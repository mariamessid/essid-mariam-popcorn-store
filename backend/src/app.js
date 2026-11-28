// Configuration de l'application Express : middlewares puis routes.
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const spec = require('./swagger');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());          // autorise le frontend (autre origine) à appeler l'API
app.use(express.json());  // transforme le corps JSON des requêtes en objet req.body

app.use('/api/auth', require('./routes/auth'));
app.use('/api/recettes', require('./routes/recettes'));
app.use('/api/tinboxes', require('./routes/tinboxes'));

// Documentation interactive : http://localhost:3000/swagger
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(spec));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler); // TOUJOURS en dernier pour attraper les erreurs des routes

module.exports = app;
