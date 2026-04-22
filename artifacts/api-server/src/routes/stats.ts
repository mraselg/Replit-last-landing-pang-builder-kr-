import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable, pagesTable } from "@workspace/db";
import { eq, and, count } from "drizzle-orm";

const router = Router();

async function getSessionUser(req: any, res: any): Promise<typeof usersTable.$inferSelect | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "unauthorized", message: "Authentication required" });
    return null;
  }
  const token = authHeader.slice(7);
  const [session] = await db.select().from(sessionsTable).where(eq(sessionsTable.token, token)).limit(1);
  if (!session || session.expiresAt < new Date()) {
    res.status(401).json({ error: "unauthorized", message: "Invalid or expired token" });
    return null;
  }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, session.userId)).limit(1);
  return user || null;
}

const PLAN_LIMITS: Record<string, number> = {
  free: 1,
  basic: 3,
  pro: -1,
  business: -1,
};

router.get("/dashboard", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const pages = await db.select().from(pagesTable).where(eq(pagesTable.userId, user.id));

  const totalPages = pages.length;
  const publishedPages = pages.filter((p) => p.status === "published").length;
  const draftPages = pages.filter((p) => p.status === "draft").length;
  const totalViews = pages.reduce((s, p) => s + p.views, 0);
  const totalLeads = pages.reduce((s, p) => s + p.leads, 0);

  const pagesLimit = PLAN_LIMITS[user.subscriptionPlan] || 1;
  const pagesRemaining = pagesLimit === -1 ? 999 : Math.max(0, pagesLimit - totalPages);

  res.json({
    totalPages,
    publishedPages,
    draftPages,
    totalViews,
    totalLeads,
    viewsThisMonth: totalViews,
    subscriptionPlan: user.subscriptionPlan,
    pagesLimit,
    pagesRemaining,
  });
});

export default router;
