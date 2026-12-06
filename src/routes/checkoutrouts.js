
import { Router } from "express";
import {
  getCheckoutSummary,
  placeCheckoutOrder,
} from "../controllers/checkoutController.js";
import protect from "../middleware/authMiddleware.js"; // Change to your actual auth middleware export.

const router = Router();

router.get("/", protect, getCheckoutSummary);
router.post("/place-order", protect, placeCheckoutOrder);

export default router;
