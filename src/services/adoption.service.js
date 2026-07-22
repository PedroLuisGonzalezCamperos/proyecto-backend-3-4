import {
    readAdoptions,
    writeAdoptions
} from "../repositories/adoption.repository.js";

// Obtener todas las adopciones
export const getAdoptions = async () => {

    return await readAdoptions();

};

// Obtener una adopción por ID
export const getAdoption = async (id) => {

    const adoptions = await readAdoptions();

    return adoptions.find(adoption => adoption.id === id);

};

// Crear una adopción
export const createAdoption = async (newAdoption) => {

    const adoptions = await readAdoptions();

    const newId =
        adoptions.length > 0
            ? adoptions[adoptions.length - 1].id + 1
            : 1;

    const adoption = {
        id: newId,
        ...newAdoption
    };

    adoptions.push(adoption);

    await writeAdoptions(adoptions);

    return adoption;

};

// Actualizar una adopción
export const updateAdoption = async (id, newData) => {

    const adoptions = await readAdoptions();

    const index = adoptions.findIndex(adoption => adoption.id === id);

    if (index === -1) {
        return null;
    }

    adoptions[index] = {
        id,
        ...newData
    };

    await writeAdoptions(adoptions);

    return adoptions[index];

};

// Eliminar una adopción
export const deleteAdoption = async (id) => {

    const adoptions = await readAdoptions();

    const index = adoptions.findIndex(adoption => adoption.id === id);

    if (index === -1) {
        return null;
    }

    const deleted = adoptions.splice(index, 1)[0];

    await writeAdoptions(adoptions);

    return deleted;

};