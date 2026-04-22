import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable, pagesTable, paymentsTable, activityTable, subscriptionsTable } from "@workspace/db";
import { eq, gte, count, sum } from "drizzle-orm";
import { GetRecentActivityQueryParams } from "@workspace/api-zod";

const router = Router();

async function requireAdmin(req: any, res: any): Promise<typeof usersTable.$inferSelect | null> {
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
  if (!user || user.role !== "admin") {
    res.status(403).json({ error: "forbidden", message: "Admin access required" });
    return null;
  }
  return user;
}

router.get("/stats", async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const [{ totalUsers }] = await db.select({ totalUsers: count() }).from(usersTable);
  const [{ activeUsers }] = await db.select({ activeUsers: count() }).from(usersTable).where(eq(usersTable.status, "active"));
  const [{ totalPages }] = await db.select({ totalPages: count() }).from(pagesTable);
  const [{ publishedPages }] = await db.select({ publishedPages: count() }).from(pagesTable).where(eq(pagesTable.status, "published"));
  const [{ totalRevenue }] = await db.select({ totalRevenue: sum(paymentsTable.amount) }).from(paymentsTable).where(eq(paymentsTable.status, "completed"));

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const [{ monthlyRevenue }] = await db
    .select({ monthlyRevenue: sum(paymentsTable.amount) })
    .from(paymentsTable)
    .where(gte(paymentsTable.createdAt, monthStart));

  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [{ recentSignups }] = await db.select({ recentSignups: count() }).from(usersTable).where(gte(usersTable.createdAt, weekAgo));
  const [{ recentPayments }] = await db.select({ recentPayments: count() }).from(paymentsTable).where(gte(paymentsTable.createdAt, weekAgo));

  const [{ freeCount }] = await db.select({ freeCount: count() }).from(usersTable).where(eq(usersTable.subscriptionPlan, "free"));
  const [{ basicCount }] = await db.select({ basicCount: count() }).from(usersTable).where(eq(usersTable.subscriptionPlan, "basic"));
  const [{ proCount }] = await db.select({ proCount: count() }).from(usersTable).where(eq(usersTable.subscriptionPlan, "pro"));
  const [{ businessCount }] = await db.select({ businessCount: count() }).from(usersTable).where(eq(usersTable.subscriptionPlan, "business"));

  res.json({
    totalUsers: Number(totalUsers),
    activeUsers: Number(activeUsers),
    totalPages: Number(totalPages),
    publishedPages: Number(publishedPages),
    totalRevenue: Number(totalRevenue) || 0,
    monthlyRevenue: Number(monthlyRevenue) || 0,
    subscriptionBreakdown: {
      free: Number(freeCount),
      basic: Number(basicCount),
      pro: Number(proCount),
      business: Number(businessCount),
    },
    recentSignups: Number(recentSignups),
    recentPayments: Number(recentPayments),
  });
});

router.get("/activity", async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const params = GetRecentActivityQueryParams.safeParse(req.query);
  const limit = params.success && params.data.limit ? params.data.limit : 20;

  const activities = await db
    .select()
    .from(activityTable)
    .orderBy(activityTable.createdAt)
    .limit(Number(limit));

  res.json({
    activities: activities.map((a) => ({
      id: a.id,
      type: a.type,
      description: a.description,
      userId: a.userId,
      userEmail: a.userEmail,
      metadata: a.metadata ? JSON.parse(a.metadata) : {},
      createdAt: a.createdAt,
    })),
  });
});

export default router;
