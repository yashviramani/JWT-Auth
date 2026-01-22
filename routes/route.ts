import { Router } from "express";
import { register, login, profile, refreshAccessToken, logout } from "../controllers/controller";
import { authenticateToken } from "../middleware/middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshAccessToken);
router.get("/profile", authenticateToken, profile);
router.post("/logout", authenticateToken, logout);



export default router;
