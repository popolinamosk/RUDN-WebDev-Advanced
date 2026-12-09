import { Router } from "express";
import { getCards, createCard, deleteCard, patchCardDone } from "../controllers/cards.controller.ts";
import { requireAuth } from "../middleware/requireAuth.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";
import { validateCardDone } from "../middleware/validateCardDone.ts";

const router = Router();

router.get("/", getCards);
router.post("/", requireAuth, validateNewCard, createCard);
router.delete("/:id", requireAuth, deleteCard);
router.patch("/:id", requireAuth, validateCardDone, patchCardDone);

export default router;