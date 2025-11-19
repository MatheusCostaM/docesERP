const express = require('express');
const cors = require('cors');
const app = express();
const routes = require('./src/routes/routes');
const config = require('./src/config/config');

const corsOptions = {
    origin: ['http://localhost:5173'],
    credentials: true
};

app.use(cors(corsOptions));

app.use(express.json());

app.use('/api', routes);

app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
});
