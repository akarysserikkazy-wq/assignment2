const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errors');

const app = express();

app.use(express.json());
app.use(logger);
app.use('/api/profiles', profileRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;