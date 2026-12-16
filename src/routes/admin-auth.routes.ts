import { Router } from "express";
import {
  loginAdmin,
  logoutAdmin,
  getAdminProfile,
} from "../controllers/admin-auth.controller";
import { verifyAdmin } from "../middlewares/admin-auth.middleware";

const router = Router();

router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);
router.get("/me", verifyAdmin, getAdminProfile);

export default router;