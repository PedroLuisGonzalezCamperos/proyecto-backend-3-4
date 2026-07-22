import fs from "fs/promises";

const path = "./src/data/adoptions.json";

// Leer todas las adopciones
export const readAdoptions = async () => {

    const data = await fs.readFile(path, "utf-8");

    return JSON.parse(data);

};

// Guardar todas las adopciones
export const writeAdoptions = async (adoptions) => {

    await fs.writeFile(
        path,
        JSON.stringify(adoptions, null, 2)
    );

};