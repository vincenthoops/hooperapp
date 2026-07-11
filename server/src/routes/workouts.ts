import { Router } from "express";
import { prisma } from "../lib/prisma";
import { requireAuth, AuthedRequest } from "../lib/auth";

const router = Router();

router.get("/", requireAuth, async (req: AuthedRequest, res) => {
  const workouts = await prisma.workout.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
    include: { drills: { orderBy: { order: "asc" } } },
  });
  res.json(workouts);
});

router.get("/:id", requireAuth, async (req: AuthedRequest, res) => {
  const workout = await prisma.workout.findFirst({
    where: { id: req.params.id, userId: req.userId },
    include: { drills: { orderBy: { order: "asc" } } },
  });
  if (!workout) return res.status(404).json({ error: "Workout not found" });
  res.json(workout);
});

router.post("/drills/:drillId/complete", requireAuth, async (req: AuthedRequest, res) => {
  const drill = await prisma.drill.findUnique({
    where: { id: req.params.drillId },
    include: { workout: true },
  });
  if (!drill || drill.workout.userId !== req.userId) {
    return res.status(404).json({ error: "Drill not found" });
  }
  if (drill.completed) {
    return res.status(409).json({ error: "Drill already completed" });
  }

  const [updatedDrill, user] = await prisma.$transaction([
    prisma.drill.update({
      where: { id: drill.id },
      data: { completed: true, completedAt: new Date() },
    }),
    prisma.user.update({
      where: { id: req.userId },
      data: { coins: { increment: drill.coinReward } },
    }),
    prisma.coinTransaction.create({
      data: { userId: req.userId!, amount: drill.coinReward, reason: `Completed drill: ${drill.name}` },
    }),
  ]);

  res.json({ drill: updatedDrill, coins: user.coins });
});

export default router;
