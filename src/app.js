require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');
const swaggerUi = require('swagger-ui-express');
const prisma = require('./db');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const catalogRoutes = require('./routes/catalogRoutes');

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(logger);
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/genres', catalogRoutes('genres'));
app.use('/directors', catalogRoutes('directors'));
app.use('/movies', require('./routes/movieRoutes'));
app.use('/reviews', require('./routes/reviewRoutes'));
const openapi = YAML.parse(fs.readFileSync(path.join(__dirname, '..', 'openapi.yaml'), 'utf8'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));
app.use(notFound);
app.use(errorHandler);

const port = Number(process.env.PORT) || 3000;
const server = app.listen(port, () => console.log(`Movie API http://localhost:${port} дээр аслаа`));
async function shutdown() {
  await prisma.$disconnect();
  server.close(() => process.exit(0));
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
module.exports = app;
