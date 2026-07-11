import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth, AuthedRequest } from "../lib/auth";

const router = Router();

router.get("/", requireAuth, async (req: AuthedRequest, res) => {
  const equip = await prisma.avatarEquip.upsert({
    where: { userId: req.userId! },
    update: {},
    create: { userId: req.userId! },
  });
  res.json(equip);
});

const equipSchema = z.object({
  slot: z.enum(["SHIRT", "SHORTS", "SHOES", "HAT"]),
  slug: z.string().nullable(),
});

const SLOT_FIELD: Record<string, "shirtSlug" | "shortsSlug" | "shoesSlug" | "hatSlug"> = {
  SHIRT: "shirtSlug",
  SHORTS: "shortsSlug",
  SHOES: "shoesSlug",
  HAT: "hatSlug",
};

router.post("/equip", requireAuth, async (req: AuthedRequest, res) => {
  const parsed = equipSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { slot, slug } = parsed.data;

  if (slug !== null) {
    const item = await prisma.shopItem.findUnique({ where: { slug } });
    if (!item || item.slot !== slot) return res.status(400).json({ error: "Item does not match slot" });

    if (item.price > 0) {
      const owned = await prisma.inventoryItem.findUnique({
        where: { userId_shopItemId: { userId: req.userId!, shopItemId: item.id } },
      });
      if (!owned) return res.status(403).json({ error: "Item not owned" });
    }
  }

  const field = SLOT_FIELD[slot];
  const equip = await prisma.avatarEquip.upsert({
    where: { userId: req.userId! },
    update: { [field]: slug },
    create: { userId: req.userId!, [field]: slug },
  });

  res.json(equip);
});

export default router;
