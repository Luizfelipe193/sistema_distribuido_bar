require('./dependencias');

const path = require('path');
const mysql = require('mysql2');
require('dotenv').config({
    path: path.resolve(__dirname, '..', 'backend', '.env')
});

const conexao = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'bar'
});

module.exports = conexao;
