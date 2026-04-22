import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, pagesTable, sessionsTable, templatesTable } from "@workspace/db";
import { eq, and, count } from "drizzle-orm";
import { CreatePageBody, UpdatePageBody, ListPagesQueryParams, GetPageParams, UpdatePageParams, DeletePageParams, PublishPageParams, GetPageStatsParams } from "@workspace/api-zod";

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
  if (!user || user.status === "suspended") {
    res.status(401).json({ error: "unauthorized", message: "Account suspended" });
    return null;
  }
  return user;
}

function formatPage(page: typeof pagesTable.$inferSelect, templateName?: string | null) {
  return {
    id: page.id,
    userId: page.userId,
    title: page.title,
    slug: page.slug,
    templateId: page.templateId,
    templateName: templateName || null,
    status: page.status,
    content: page.content,
    customDomain: page.customDomain,
    seoTitle: page.seoTitle,
    seoDescription: page.seoDescription,
    views: page.views,
    leads: page.leads,
    publishedAt: page.publishedAt,
    createdAt: page.createdAt,
    updatedAt: page.updatedAt,
  };
}

router.get("/", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const params = ListPagesQueryParams.safeParse(req.query);
  const { status, userId } = params.success ? params.data : {};

  let targetUserId = user.id;
  if (userId && user.role === "admin") {
    targetUserId = Number(userId);
  }

  const conditions = [eq(pagesTable.userId, targetUserId)];
  if (status) conditions.push(eq(pagesTable.status, status));

  const pages = await db
    .select()
    .from(pagesTable)
    .where(and(...conditions))
    .orderBy(pagesTable.updatedAt);

  const [{ total }] = await db
    .select({ total: count() })
    .from(pagesTable)
    .where(and(...conditions));

  res.json({ pages: pages.map((p) => formatPage(p)), total: Number(total) });
});

router.post("/", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const parsed = CreatePageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const slug = `${parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;

  let templateContent = {};
  let templateName = null;
  if (parsed.data.templateId) {
    const [template] = await db
      .select()
      .from(templatesTable)
      .where(eq(templatesTable.id, parsed.data.templateId))
      .limit(1);
    if (template) {
      templateContent = template.content as object;
      templateName = template.name;
      await db
        .update(templatesTable)
        .set({ usageCount: template.usageCount + 1 })
        .where(eq(templatesTable.id, template.id));
    }
  }

  const [page] = await db
    .insert(pagesTable)
    .values({
      userId: user.id,
      title: parsed.data.title,
      slug,
      templateId: parsed.data.templateId,
      content: parsed.data.content || templateContent,
    })
    .returning();

  res.status(201).json(formatPage(page, templateName));
});

router.get("/:pageId", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const pageId = Number(req.params.pageId);
  const [page] = await db.select().from(pagesTable).where(eq(pagesTable.id, pageId)).limit(1);

  if (!page || (page.userId !== user.id && user.role !== "admin")) {
    res.status(404).json({ error: "not_found", message: "Page not found" });
    return;
  }

  let templateName = null;
  if (page.templateId) {
    const [template] = await db.select().from(templatesTable).where(eq(templatesTable.id, page.templateId)).limit(1);
    if (template) templateName = template.name;
  }

  res.json(formatPage(page, templateName));
});

router.put("/:pageId", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const pageId = Number(req.params.pageId);
  const parsed = UpdatePageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const [existing] = await db.select().from(pagesTable).where(eq(pagesTable.id, pageId)).limit(1);
  if (!existing || (existing.userId !== user.id && user.role !== "admin")) {
    res.status(404).json({ error: "not_found", message: "Page not found" });
    return;
  }

  const updates: any = { updatedAt: new Date() };
  if (parsed.data.title !== undefined) updates.title = parsed.data.title;
  if (parsed.data.content !== undefined) updates.content = parsed.data.content;
  if (parsed.data.customDomain !== undefined) updates.customDomain = parsed.data.customDomain;
  if (parsed.data.seoTitle !== undefined) updates.seoTitle = parsed.data.seoTitle;
  if (parsed.data.seoDescription !== undefined) updates.seoDescription = parsed.data.seoDescription;
  if (parsed.data.status !== undefined) updates.status = parsed.data.status;

  const [updated] = await db.update(pagesTable).set(updates).where(eq(pagesTable.id, pageId)).returning();
  res.json(formatPage(updated));
});

router.delete("/:pageId", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const pageId = Number(req.params.pageId);
  const [existing] = await db.select().from(pagesTable).where(eq(pagesTable.id, pageId)).limit(1);

  if (!existing || (existing.userId !== user.id && user.role !== "admin")) {
    res.status(404).json({ error: "not_found", message: "Page not found" });
    return;
  }

  await db.delete(pagesTable).where(eq(pagesTable.id, pageId));
  res.json({ message: "Page deleted successfully" });
});

router.post("/:pageId/publish", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const pageId = Number(req.params.pageId);
  const [existing] = await db.select().from(pagesTable).where(eq(pagesTable.id, pageId)).limit(1);

  if (!existing || (existing.userId !== user.id && user.role !== "admin")) {
    res.status(404).json({ error: "not_found", message: "Page not found" });
    return;
  }

  const [updated] = await db
    .update(pagesTable)
    .set({ status: "published", publishedAt: new Date(), updatedAt: new Date() })
    .where(eq(pagesTable.id, pageId))
    .returning();

  res.json(formatPage(updated));
});

router.get("/:pageId/stats", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const pageId = Number(req.params.pageId);
  const [page] = await db.select().from(pagesTable).where(eq(pagesTable.id, pageId)).limit(1);

  if (!page || (page.userId !== user.id && user.role !== "admin")) {
    res.status(404).json({ error: "not_found", message: "Page not found" });
    return;
  }

  const dailyViews = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      date: d.toISOString().split("T")[0],
      views: Math.floor(Math.random() * 50) + (i === 6 ? page.views % 50 : 0),
    };
  });

  res.json({
    pageId: page.id,
    totalViews: page.views,
    totalLeads: page.leads,
    viewsToday: dailyViews[6].views,
    viewsThisWeek: dailyViews.reduce((a, b) => a + b.views, 0),
    viewsThisMonth: page.views,
    conversionRate: page.views > 0 ? (page.leads / page.views) * 100 : 0,
    dailyViews,
  });
});

export default router;
