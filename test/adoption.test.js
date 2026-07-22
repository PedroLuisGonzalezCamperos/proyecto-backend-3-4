import request from "supertest";
import app from "../src/app.js";

describe("Adoption API", () => {

    // =========================
    // GET
    // =========================

    test("GET /api/adoptions debe responder con status 200", async () => {

        const response = await request(app)
            .get("/api/adoptions");

        expect(response.statusCode).toBe(200);

    });

    test("GET /api/adoptions debe devolver un arreglo", async () => {

        const response = await request(app)
            .get("/api/adoptions");

        expect(Array.isArray(response.body)).toBe(true);

    });

    // =========================
    // GET BY ID
    // =========================

    test("GET /api/adoptions/1 debe responder con status 200", async () => {

        const response = await request(app)
            .get("/api/adoptions/1");

        expect(response.statusCode).toBe(200);

    });

    test("GET /api/adoptions/999 debe responder con 404", async () => {

        const response = await request(app)
            .get("/api/adoptions/999");

        expect(response.statusCode).toBe(404);

    });

    // =========================
    // POST
    // =========================

    test("POST /api/adoptions debe crear una nueva adopción", async () => {

        const response = await request(app)
            .post("/api/adoptions")
            .send({
                pet: "Luna",
                species: "Dog",
                owner: "Maria",
                status: "Pending"
            });

        expect(response.statusCode).toBe(201);

    });

    test("POST /api/adoptions debe responder 400 si faltan datos", async () => {

        const response = await request(app)
            .post("/api/adoptions")
            .send({
                pet: "Luna"
            });

        expect(response.statusCode).toBe(400);

    });

    // =========================
    // PUT
    // =========================

    test("PUT /api/adoptions/1 debe actualizar una adopción", async () => {

        const response = await request(app)
            .put("/api/adoptions/1")
            .send({
                pet: "Firulais",
                species: "Dog",
                owner: "Pedro",
                status: "Adopted"
            });

        expect(response.statusCode).toBe(200);

    });

    test("PUT /api/adoptions/999 debe responder con 404", async () => {

        const response = await request(app)
            .put("/api/adoptions/999")
            .send({
                pet: "Firulais",
                species: "Dog",
                owner: "Pedro",
                status: "Adopted"
            });

        expect(response.statusCode).toBe(404);

    });

    // =========================
    // DELETE
    // =========================

    test("DELETE /api/adoptions/1 debe eliminar una adopción", async () => {

        const response = await request(app)
            .delete("/api/adoptions/1");

        expect(response.statusCode).toBe(200);

    });

    test("DELETE /api/adoptions/999 debe responder con 404", async () => {

        const response = await request(app)
            .delete("/api/adoptions/999");

        expect(response.statusCode).toBe(404);

    });

});