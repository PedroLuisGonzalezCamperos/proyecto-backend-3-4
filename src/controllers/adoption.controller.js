import {
    getAdoptions,
    getAdoption,
    createAdoption,
    updateAdoption,
    deleteAdoption
} from "../services/adoption.service.js";

// Obtener todas
export const getAllAdoptions = async (req, res) => {

    try {

        const adoptions = await getAdoptions();

        res.status(200).json(adoptions);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Obtener una
export const getAdoptionById = async (req, res) => {

    try {

        const { id } = req.params;

        const adoption = await getAdoption(Number(id));

        if (!adoption) {

            return res.status(404).json({
                message: "Adopción no encontrada"
            });

        }

        res.status(200).json(adoption);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Crear
export const addAdoption = async (req, res) => {

    try {

        const { pet, species, owner, status } = req.body;

        if (!pet || !species || !owner || !status) {

            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });

        }

        const adoption = await createAdoption(req.body);

        res.status(201).json(adoption);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Actualizar
export const editAdoption = async (req, res) => {

    try {

        const { id } = req.params;

        const adoption = await updateAdoption(Number(id), req.body);

        if (!adoption) {

            return res.status(404).json({
                message: "Adopción no encontrada"
            });

        }

        res.status(200).json(adoption);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Eliminar
export const removeAdoption = async (req, res) => {

    try {

        const { id } = req.params;

        const adoption = await deleteAdoption(Number(id));

        if (!adoption) {

            return res.status(404).json({
                message: "Adopción no encontrada"
            });

        }

        res.status(200).json({
            message: "Adopción eliminada correctamente"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};