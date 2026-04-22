import { db, templatesTable, pool } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { logger } from "../lib/logger";

type SeedTemplate = {
  name: string;
  namebn: string;
  category: string;
  tier: "free" | "pro" | "business";
  thumbnailUrl: string;
  previewUrl?: string;
  content: Record<string, unknown>;
};

const SEED_TEMPLATES: SeedTemplate[] = [
  {
    name: "Modern Storefront",
    namebn: "মডার্ন স্টোরফ্রন্ট",
    category: "ecommerce",
    tier: "pro",
    thumbnailUrl: "/themes/ecommerce.webp",
    content: { sections: ["hero", "product-grid", "testimonials", "footer"] },
  },
  {
    name: "Learn Pro Academy",
    namebn: "লার্ন প্রো একাডেমি",
    category: "course",
    tier: "pro",
    thumbnailUrl: "/themes/course.webp",
    content: { sections: ["hero", "course-list", "instructor", "pricing", "footer"] },
  },
  {
    name: "Consult Studio",
    namebn: "কনসাল্ট স্টুডিও",
    category: "service",
    tier: "free",
    thumbnailUrl: "/themes/service.webp",
    content: { sections: ["hero", "services", "testimonials", "booking", "footer"] },
  },
  {
    name: "EventPulse",
    namebn: "ইভেন্টপালস",
    category: "event",
    tier: "free",
    thumbnailUrl: "/themes/event.webp",
    content: { sections: ["hero", "schedule", "speakers", "tickets", "footer"] },
  },
  {
    name: "Bistro Carte",
    namebn: "বিস্ট্রো কার্ত",
    category: "restaurant",
    tier: "business",
    thumbnailUrl: "/themes/restaurant.webp",
    content: { sections: ["hero", "menu", "gallery", "reservation", "footer"] },
  },
  {
    name: "AppLaunch",
    namebn: "অ্যাপলঞ্চ",
    category: "app",
    tier: "pro",
    thumbnailUrl: "/themes/app.webp",
    content: { sections: ["hero", "features", "screenshots", "download", "footer"] },
  },
  {
    name: "Folio Minimal",
    namebn: "ফোলিও মিনিমাল",
    category: "portfolio",
    tier: "free",
    thumbnailUrl: "/themes/portfolio.webp",
    content: { sections: ["hero", "projects", "about", "contact", "footer"] },
  },
  {
    name: "Neon Agency",
    namebn: "নিয়ন এজেন্সি",
    category: "agency",
    tier: "business",
    thumbnailUrl: "/themes/agency.webp",
    content: { sections: ["hero", "clients", "case-studies", "team", "footer"] },
  },
];

export async function seedTemplates(): Promise<void> {
  for (const tpl of SEED_TEMPLATES) {
    const existing = await db
      .select()
      .from(templatesTable)
      .where(and(eq(templatesTable.name, tpl.name), eq(templatesTable.category, tpl.category)))
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(templatesTable)
        .set({
          namebn: tpl.namebn,
          tier: tpl.tier,
          thumbnailUrl: tpl.thumbnailUrl,
          previewUrl: tpl.previewUrl ?? null,
          content: tpl.content,
        })
        .where(eq(templatesTable.id, existing[0]!.id));
      logger.info({ name: tpl.name }, "Seed: updated template");
    } else {
      await db.insert(templatesTable).values({
        name: tpl.name,
        namebn: tpl.namebn,
        category: tpl.category,
        tier: tpl.tier,
        thumbnailUrl: tpl.thumbnailUrl,
        previewUrl: tpl.previewUrl ?? null,
        content: tpl.content,
      });
      logger.info({ name: tpl.name }, "Seed: inserted template");
    }
  }
}

const isEntry = import.meta.url === `file://${process.argv[1]}`;
if (isEntry) {
  seedTemplates()
    .then(async () => {
      logger.info("Template seed complete");
      await pool.end();
      process.exit(0);
    })
    .catch(async (err) => {
      logger.error({ err }, "Template seed failed");
      await pool.end();
      process.exit(1);
    });
}
