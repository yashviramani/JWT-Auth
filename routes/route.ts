import { Router } from "express";
import { register, registerAdmin, login, profile, refreshAccessToken, logout, getallusers, getalladmin } from "../controllers/controller";
import { authenticateToken } from "../middleware/middleware";
const router = Router();

router.post("/register", register);
router.post("/registerAdmin", registerAdmin);
router.post("/login", login);
router.post("/refresh", refreshAccessToken);
router.get("/profile", authenticateToken, profile);
router.post("/logout", authenticateToken, logout);
router.get("/getallusers", getallusers);
router.get("/getalladmin", getalladmin);

export default router;