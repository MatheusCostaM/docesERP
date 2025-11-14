const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

// Carrega variáveis de ambiente com base no ambiente atual
const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env';
dotenv.config({ path: path.resolve(__dirname, '../../', envFile) });

const isProduction = process.env.NODE_ENV === 'production';

const config = {
  host: isProduction ? process.env.DB_HOST_PROD : process.env.DB_HOST,
  user: isProduction ? process.env.DB_USER_PROD : process.env.DB_USER,
  password: isProduction ? process.env.DB_PASSWORD_PROD : process.env.DB_PASSWORD,
  database: isProduction ? process.env.DB_NAME_PROD : process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const pool = mysql.createPool(config);

console.log(`🟢 Conectado ao banco de dados (${isProduction ? 'produção' : 'desenvolvimento'})`);

module.exports = pool;
