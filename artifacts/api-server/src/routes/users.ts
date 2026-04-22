import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, pagesTable, sessionsTable, activityTable } from "@workspace/db";
import { eq, ilike, or, and, sql, count } from "drizzle-orm";
import { ListUsersQueryParams, UpdateUserBody, GetUserParams, SuspendUserParams, ActivateUserParams } from "@workspace/api-zod";

const router = Router();

async function requireAdmin(req: any, res: any): Promise<typeof usersTable.$inferSelect | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "unauthorized", message: "Authentication required" });
    return null;
  }
  const { sessionsTable: sessions } = await import("@workspace/db");
  const [session] = await db
    .select()
    .from(sessions)
    .where(eq(sessions.token, authHeader.slice(7)))
    .limit(1);
  if (!session) {
    res.status(401).json({ error: "unauthorized", message: "Invalid token" });
    return null;
  }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, session.userId)).limit(1);
  if (!user || user.role !== "admin") {
    res.status(403).json({ error: "forbidden", message: "Admin access required" });
    return null;
  }
  return user;
}

function formatUser(user: typeof usersTable.$inferSelect, pagesCount = 0) {
  return {
    id: user.id,
    email: user.email,
    mobile: user.mobile,
    fullName: user.fullName,
    role: user.role,
    status: user.status,
    subscriptionPlan: user.subscriptionPlan,
    subscriptionExpiresAt: user.subscriptionExpiresAt,
    pagesCount,
    createdAt: user.createdAt,
  };
}

router.get("/", async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const parsed = ListUsersQueryParams.safeParse(req.query);
  const { page = 1, limit = 20, search, role, status } = parsed.success ? parsed.data : {};

  const conditions = [];
  if (search) {
    conditions.push(
      or(
        ilike(usersTable.email, `%${search}%`),
        ilike(usersTable.fullName, `%${search}%`),
        ilike(usersTable.mobile, `%${search}%`)
      )
    );
  }
  if (role) conditions.push(eq(usersTable.role, role));
  if (status) conditions.push(eq(usersTable.status, status));

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const [{ total }] = await db
    .select({ total: count() })
    .from(usersTable)
    .where(where);

  const users = await db
    .select()
    .from(usersTable)
    .where(where)
    .limit(Number(limit))
    .offset((Number(page) - 1) * Number(limit))
    .orderBy(usersTable.createdAt);

  const pagesCounts = await Promise.all(
    users.map(async (u) => {
      const [{ c }] = await db
        .select({ c: count() })
        .from(pagesTable)
        .where(eq(pagesTable.userId, u.id));
      return c;
    })
  );

  res.json({
    users: users.map((u, i) => formatUser(u, Number(pagesCounts[i]))),
    total: Number(total),
    page: Number(page),
    limit: Number(limit),
  });
});

router.get("/:userId", async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const parsed = GetUserParams.safeParse({ userId: Number(req.params.userId) });
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_params", message: "Invalid userId" });
    return;
  }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parsed.data.userId)).limit(1);
  if (!user) {
    res.status(404).json({ error: "not_found", message: "User not found" });
    return;
  }

  const [{ c }] = await db.select({ c: count() }).from(pagesTable).where(eq(pagesTable.userId, user.id));
  res.json(formatUser(user, Number(c)));
});

router.patch("/:userId", async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const userId = Number(req.params.userId);
  const parsed = UpdateUserBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const updates: any = {};
  if (parsed.data.fullName !== undefined) updates.fullName = parsed.data.fullName;
  if (parsed.data.role !== undefined) updates.role = parsed.data.role;
  if (parsed.data.status !== undefined) updates.status = parsed.data.status;
  if (parsed.data.subscriptionPlan !== undefined) {
    updates.subscriptionPlan = parsed.data.subscriptionPlan;
    updates.updatedAt = new Date();
  }

  const [user] = await db
    .update(usersTable)
    .set({ ...updates, updatedAt: new Date() })
    .where(eq(usersTable.id, userId))
    .returning();

  if (!user) {
    res.status(404).json({ error: "not_found", message: "User not found" });
    return;
  }

  const [{ c }] = await db.select({ c: count() }).from(pagesTable).where(eq(pagesTable.userId, userId));
  res.json(formatUser(user, Number(c)));
});

router.post("/:userId/suspend", async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const userId = Number(req.params.userId);
  await db.update(usersTable).set({ status: "suspended", updatedAt: new Date() }).where(eq(usersTable.id, userId));

  await db.insert(activityTable).values({
    type: "user_suspend",
    description: `User suspended by admin`,
    userId,
    metadata: JSON.stringify({ adminId: admin.id }),
  });

  res.json({ message: "User suspended successfully" });
});

router.post("/:userId/activate", async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const userId = Number(req.params.userId);
  await db.update(usersTable).set({ status: "active", updatedAt: new Date() }).where(eq(usersTable.id, userId));

  res.json({ message: "User activated successfully" });
});

export default router;
