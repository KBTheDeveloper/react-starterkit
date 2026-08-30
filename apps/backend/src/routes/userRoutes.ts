import express from "express";
import {
  getUsers,
  createUser,
  deleteUser,
} from "../controllers/userController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { validate } from "../middleware/validate.js";
import { createUserSchema } from "../validation/schemas.js";

const router = express.Router();

router.use(verifyToken); // protect all user routes

router.get("/", getUsers);
router.post("/", requireAdmin, validate(createUserSchema), createUser);
router.delete("/:id", deleteUser);

export default router;
