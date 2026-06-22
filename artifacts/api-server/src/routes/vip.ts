import { Router } from "express";
import { db } from "@workspace/db";
import { vipLevelsTable, userVipTable, usersTable } from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";
import { requireAuth, AuthRequest } from "../middlewares/auth.middleware";

const router = Router();

router.get("/levels", async (req, res) => {
  const levels = await db.select().from(vipLevelsTable).orderBy(asc(vipLevelsTable.level));
  res.json({ levels });
});

router.use(requireAuth as any);

router.get("/my-vip", async (req: AuthRequest, res) => {
  const [vip] = await db.select().from(userVipTable).where(eq(userVipTable.userId, req.user!.id));
  const levels = await db.select().from(vipLevelsTable).orderBy(asc(vipLevelsTable.level));
  const currentLevel = levels.find(l => l.level === (vip?.vipLevel ?? 0));
  res.json({ vip: vip ?? { userId: req.user!.id, vipLevel: 0 }, currentLevel, levels });
});

export default router;
