import { Sequelize } from 'sequelize';
import mysql from 'mysql2/promise'; // Importamos la librería nativa de MySQL
import dotenv from 'dotenv';

dotenv.config();

const databaseName = process.env.DB_NAME || 'equipos';

// 1. Función interna para asegurar que la base de datos exista en tu servidor
const asegurarBaseDeDatos = async () => {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });
        
        // Ejecutamos el comando SQL de forma automática desde Node.js
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseName}\`;`);
        await connection.end();
        console.log(`Base de datos "${databaseName}" verificada/creada con éxito.`);
    } catch (error) {
        console.error('Error al intentar crear la base de datos automáticamente:', error.message);
    }
};

// Ejecutamos la creación automática antes de configurar Sequelize
await asegurarBaseDeDatos();

// 2. Configuración normal de tu Sequelize
export const sequelize = new Sequelize(
    databaseName,
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql',
        logging: false
    }
);