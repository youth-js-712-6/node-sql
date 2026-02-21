import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
    host: 'centerbeam.proxy.rlwy.net',
    port: 59356,
    user: 'root',
    password: 'niZZKBtVchrdhWTgjhoTVILgFVFMTWce',
    database: 'soccer',
});

export default connection;