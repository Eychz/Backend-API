import * as authController from "@/controllers/authController.js";
import { validateSchema } from "@/middlewares/validate-schema";
import { Router } from "express";
import {
    refreshTokenSchema,
    resendVerificationSchema,
    verifyEmailSchema,
    signupSchema,
    loginSchema,
} from "@/schemas/auth";

const router = Router();

router.post("/v1/signup", validateSchema(signupSchema), authController.signup);
router.get("/v1/verify", validateSchema(verifyEmailSchema), authController.verifyEmail);
router.post("/v1/login", validateSchema(loginSchema), authController.login);
router.post("/v1/refresh", validateSchema(refreshTokenSchema), authController.refreshToken);
router.post("/v1/resend-verification", validateSchema(resendVerificationSchema), authController.resendVerification);

export default router;
