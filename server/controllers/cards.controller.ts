import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";
import { currentUser } from "../middleware/requireAuth.ts";

function parseId(value: string): number | null {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

export async function getCards(req: Request, res: Response) {
  const cards = await cardsService.getAll();
  res.json(cards);
}

export async function createCard(req: Request, res: Response) {
  const user = currentUser(req);
  const card = await cardsService.create(req.body.title.trim(), user.id);
  res.status(201).json(card);
}

export async function deleteCard(req: Request, res: Response) {
  const id = parseId(req.params.id);

  if (id === null) {
    res.status(400).json({ error: "id карточки должен быть целым положительным числом" });
    return;
  }

  const user = currentUser(req);
  const result = await cardsService.remove(id, user.id, user.role);

  switch (result) {
    case "ok":
      res.status(204).end();
      return;
    case "not-found":
      res.status(404).json({ error: "Карточка не найдена" });
      return;
    case "forbidden":
      res.status(403).json({ error: "Нельзя удалить чужую карточку" });
      return;
  }
}

export async function patchCardDone(req: Request, res: Response) {
  const id = parseId(req.params.id);

  if (id === null) {
    res.status(400).json({ error: "id карточки должен быть целым положительным числом" });
    return;
  }

  const card = await cardsService.updateCardDone(id, req.body.isDone);

  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.json(card);
}
