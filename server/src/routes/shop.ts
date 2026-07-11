import { Router } from "express";
import { prisma } from "../lib/prisma";
import { requireAuth, AuthedRequest } from "../lib/auth";

const router = Router();

router.get("/", requireAuth, async (req: AuthedRequest, res) => {
  const [items, owned] = await Promise.all([
    prisma.shopItem.findMany({ orderBy: [{ slot: "asc" }, { price: "asc" }] }),
    prisma.inventoryItem.findMany({ where: { userId: req.userId }, select: { shopItemId: true } }),
  ]);
  const ownedIds = new Set(owned.map((o) => o.shopItemId));
  res.json(items.map((item) => ({ ...item, owned: item.price === 0 || ownedIds.has(item.id) })));
});

router.post("/:slug/purchase", requireAuth, async (req: AuthedRequest, res) => {
  const item = await prisma.shopItem.findUnique({ where: { slug: req.params.slug } });
  if (!item) return res.status(404).json({ error: "Item not found" });

  const existing = await prisma.inventoryItem.findUnique({
    where: { userId_shopItemId: { userId: req.userId!, shopItemId: item.id } },
  });
  if (existing) return res.status(409).json({ error: "Already owned" });

  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user || user.coins < item.price) return res.status(402).json({ error: "Not enough coins" });

  const [, updatedUser] = await prisma.$transaction([
    prisma.inventoryItem.create({ data: { userId: req.userId!, shopItemId: item.id } }),
    prisma.user.update({ where: { id: req.userId }, data: { coins: { decrement: item.price } } }),
    prisma.coinTransaction.create({
      data: { userId: req.userId!, amount: -item.price, reason: `Purchased ${item.name}` },
    }),
  ]);

  res.status(201).json({ item, coins: updatedUser.coins });
});

export default router;
