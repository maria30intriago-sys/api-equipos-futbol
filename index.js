import express from 'express';
import { sequelize } from './db/conexion.js';
import EquipoRouter from './router/EquipoRouter.js';

const app = express();
const port = 3000;


app.use(express.json());


app.use('/api', EquipoRouter);

const main = async () => {
    try {
        
        await sequelize.authenticate();
        console.log(' Conexión establecida correctamente con MySQL.');

       
        await sequelize.sync({ alter: true });
        console.log(' Tablas sincronizadas con éxito.');

        app.listen(port, () => {
            console.log(` Servidor levantado en: http://localhost:${port}`);
        });
    } catch (error) {
        console.error(' No se pudo conectar a la base de datos:', error.message);
    }
};

main();

