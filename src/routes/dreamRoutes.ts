import { Router } from "express";

import * as dreamController from "@/controllers/dreamController";
import { validateSchema } from "@/middlewares/validate-schema";
import { requireAuth } from "@/middlewares/authMiddleware.js";

import {
    createDreamSchema,
    updateDreamSchema,
} from "@/schemas/dream";

const router = Router();

router.use(requireAuth);

router.post("/v1/dream", validateSchema(createDreamSchema), dreamController.createDream);
router.get("/v1/dream", dreamController.getDreams);
router.get("/v1/dream/:id", dreamController.getDreamById);
router.put("/v1/dream/:id", validateSchema(updateDreamSchema), dreamController.updateDream);
router.delete("/v1/dream/:id", dreamController.deleteDream);

export default router;
