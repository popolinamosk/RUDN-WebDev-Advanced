import type { Card } from "../types/card.ts";
import type { Role } from "../types/user.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

export type RemoveResult = "ok" | "not-found" | "forbidden";

export async function getAll(): Promise<Card[]> {
  return cardsRepository.findAll();
}

export async function create(title: string, ownerId: number): Promise<Card> {
  return cardsRepository.insert(title, ownerId);
}

export async function remove(
  id: number,
  userId: number,
  role: Role,
): Promise<RemoveResult> {
  const card = await cardsRepository.findById(id);

  if (card === null) {
    return "not-found";
  }

  const isOwner = card.ownerId === userId;
  const isModerator = role === "moderator";

  if (!isOwner && !isModerator) {
    return "forbidden";
  }

  await cardsRepository.deleteById(id);

  return "ok";
}

export async function updateCardDone(id: number, isDone: boolean): Promise<Card | null> {
  return cardsRepository.setDone(id, isDone);
}
