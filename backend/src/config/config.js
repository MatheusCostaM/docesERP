// config/config.js
require('dotenv').config();

module.exports = {
    port: process.env.PORT || 3001,
    jwtSecret: process.env.JWT_SECRET || 'your_secret_key',
};
