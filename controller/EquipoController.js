import { Equipo } from "../model/EquipoModel.js";

// MÉTODO 1: Traer todos los equipos
export const getAllEquipos = async (req, res) => {
    try {
        const equipos = await Equipo.findAll();
        return res.json(equipos);
    } catch (error) {
        console.error('Error al obtener equipos:', error);
        return res.status(500).json({ error: 'Error interno del servidor al obtener los equipos.' });
    }
};

// MÉTODO 2: Traer un equipo por ID
export const getEquipoById = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Validación: Verificar si el ID provisto es un número válido
        if (isNaN(id)) {
            return res.status(400).json({ error: 'El ID proporcionado debe ser un número válido.' });
        }

        const equipo = await Equipo.findByPk(id);

        // Validación: Controlar si el equipo no existe en la BD
        if (!equipo) {
            return res.status(404).json({ error: 'El equipo solicitado no existe.' });
        }

        return res.json(equipo);
    } catch (error) {
        console.error('Error al obtener equipo por ID:', error);
        return res.status(500).json({ error: 'Error interno del servidor.' });
    }
};

// MÉTODO 3: Crear un nuevo equipo
export const createEquipo = async (req, res) => {
    try {
        const { nombre, ciudad, pais, estadio, anio_fundacion } = req.body;

        // Validación: Controlar campos obligatorios vacíos
        if (!nombre || !ciudad || !pais || !estadio || !anio_fundacion) {
            return res.status(400).json({ error: 'Todos los campos (nombre, ciudad, pais, estadio, anio_fundacion) son obligatorios.' });
        }

        // Validación: Validar que el año de fundación tenga sentido
        if (isNaN(anio_fundacion) || anio_fundacion < 1800 || anio_fundacion > 2026) {
            return res.status(400).json({ error: 'El año de fundación debe ser un número de año válido.' });
        }

        const nuevoEquipo = await Equipo.create({
            nombre,
            ciudad,
            pais,
            estadio,
            anio_fundacion
        });

        return res.status(201).json(nuevoEquipo);
    } catch (error) {
        console.error('Error al crear el equipo:', error);
        return res.status(500).json({ error: 'Error interno al intentar registrar el equipo.' });
    }
};