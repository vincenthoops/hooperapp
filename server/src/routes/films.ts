import { Router } from "express";
import multer from "multer";
import path from "path";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth, AuthedRequest } from "../lib/auth";
import { generateWorkout, FocusArea } from "../lib/drillBank";

const router = Router();

const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(__dirname, "..", "..", "uploads"),
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
  }),
  limits: { fileSize: 200 * 1024 * 1024 }, // 200MB
});

const submitSchema = z.object({
  title: z.string().min(1).max(80),
  focusArea: z.enum(["SHOOTING", "BALLHANDLING", "CONDITIONING", "DEFENSE", "ATHLETICISM"]),
  notes: z.string().max(500).optional(),
});

// Accepts an optional video file (`film`) plus metadata about what to focus
// on. A real implementation would sample frames from the video and send them
// to a vision model; here `generateWorkout` stands in for that analysis step
// so the rest of the product (coins, shop, avatar) can be built and tested
// end-to-end without depending on a live model.
router.post("/", requireAuth, upload.single("film"), async (req: AuthedRequest, res) => {
  const parsed = submitSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { title, focusArea, notes } = parsed.data;

  const submission = await prisma.filmSubmission.create({
    data: {
      userId: req.userId!,
      title,
      focusArea: focusArea as FocusArea,
      notes,
      videoUri: req.file ? `/uploads/${req.file.filename}` : null,
      status: "ANALYZED",
    },
  });

  const generated = generateWorkout(focusArea as FocusArea);
  const workout = await prisma.workout.create({
    data: {
      userId: req.userId!,
      filmSubmissionId: submission.id,
      title: generated.title,
      aiSummary: generated.aiSummary,
      drills: {
        create: generated.drills.map((d) => ({
          name: d.name,
          description: d.description,
          sets: d.sets,
          reps: d.reps,
          durationSeconds: d.durationSeconds,
          coinReward: d.coinReward,
          order: d.order,
        })),
      },
    },
    include: { drills: { orderBy: { order: "asc" } } },
  });

  res.status(201).json({ submission, workout });
});

router.get("/", requireAuth, async (req: AuthedRequest, res) => {
  const submissions = await prisma.filmSubmission.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
    include: { workout: { include: { drills: { orderBy: { order: "asc" } } } } },
  });
  res.json(submissions);
});

export default router;
