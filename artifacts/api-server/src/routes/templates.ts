import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable, templatesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { ListTemplatesQueryParams, CreateTemplateBody, GetTemplateParams } from "@workspace/api-zod";

const router = Router();

async function getSessionUser(req: any, res: any): Promise<typeof usersTable.$inferSelect | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7);
  const [session] = await db.select().from(sessionsTable).where(eq(sessionsTable.token, token)).limit(1);
  if (!session || session.expiresAt < new Date()) return null;
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, session.userId)).limit(1);
  return user || null;
}

function formatTemplate(t: typeof templatesTable.$inferSelect) {
  return {
    id: t.id,
    name: t.name,
    namebn: t.namebn,
    category: t.category,
    tier: t.tier,
    thumbnailUrl: t.thumbnailUrl,
    previewUrl: t.previewUrl,
    content: t.content,
    usageCount: t.usageCount,
    createdAt: t.createdAt,
  };
}

router.get("/", async (req, res) => {
  const params = ListTemplatesQueryParams.safeParse(req.query);
  const { category, tier } = params.success ? params.data : {};

  const conditions = [];
  if (category) conditions.push(eq(templatesTable.category, category));
  if (tier) conditions.push(eq(templatesTable.tier, tier));

  const templates = await db
    .select()
    .from(templatesTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(templatesTable.usageCount);

  res.json({ templates: templates.map(formatTemplate), total: templates.length });
});

router.get("/:templateId", async (req, res) => {
  const templateId = Number(req.params.templateId);
  const [template] = await db.select().from(templatesTable).where(eq(templatesTable.id, templateId)).limit(1);

  if (!template) {
    res.status(404).json({ error: "not_found", message: "Template not found" });
    return;
  }

  res.json(formatTemplate(template));
});

router.post("/", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user || user.role !== "admin") {
    res.status(403).json({ error: "forbidden", message: "Admin access required" });
    return;
  }

  const parsed = CreateTemplateBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const [template] = await db
    .insert(templatesTable)
    .values({
      name: parsed.data.name,
      namebn: parsed.data.namebn,
      category: parsed.data.category,
      tier: parsed.data.tier,
      content: parsed.data.content || {},
    })
    .returning();

  res.status(201).json(formatTemplate(template));
});

export default router;
