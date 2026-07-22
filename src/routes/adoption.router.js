import { Router } from "express";

import {
    getAllAdoptions,
    getAdoptionById,
    addAdoption,
    editAdoption,
    removeAdoption
} from "../controllers/adoption.controller.js";

const router = Router();

router.get("/", getAllAdoptions);

router.get("/:id", getAdoptionById);

router.post("/", addAdoption);

router.put("/:id", editAdoption);

router.delete("/:id", removeAdoption);

export default router;