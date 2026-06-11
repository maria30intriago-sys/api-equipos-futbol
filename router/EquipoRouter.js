import { Router } from "express";
import { getAllEquipos, getEquipoById, createEquipo } from "../controller/equipoController.js";

const router = Router();

// Definición de endpoints
router.get('/equipos', getAllEquipos);
router.get('/equipos/:id', getEquipoById);
router.post('/equipos', createEquipo);

export default router;