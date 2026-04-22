import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable, subscriptionsTable, activityTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { UpgradeSubscriptionBody } from "@workspace/api-zod";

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

const PLANS = [
  {
    id: "free",
    name: "Free",
    namebn: "ফ্রি",
    priceMonthly: 0,
    priceLifetime: 0,
    pagesLimit: 1,
    features: ["1 Landing Page", "5 Basic Themes", "Mobile Responsive", "Email Support"],
    featuresbn: ["১টি ল্যান্ডিং পেজ", "৫টি বেসিক থিম", "মোবাইল রেসপনসিভ", "ইমেইল সাপোর্ট"],
  },
  {
    id: "basic",
    name: "Basic",
    namebn: "বেসিক",
    priceMonthly: 499,
    priceLifetime: 999,
    pagesLimit: 3,
    features: ["3 Landing Pages", "20 Basic Themes", "Mobile Responsive", "Email Support", "Custom Subdomain"],
    featuresbn: ["৩টি ল্যান্ডিং পেজ", "২০টি বেসিক থিম", "মোবাইল রেসপনসিভ", "ইমেইল সাপোর্ট", "কাস্টম সাবডোমেইন"],
  },
  {
    id: "pro",
    name: "Pro",
    namebn: "প্রো",
    priceMonthly: 999,
    priceLifetime: 1999,
    pagesLimit: -1,
    features: ["Unlimited Pages", "All Premium Themes", "Custom Domain", "SEO Optimization", "Priority Support", "Analytics Dashboard"],
    featuresbn: ["আনলিমিটেড পেজ", "সব প্রিমিয়াম থিম", "কাস্টম ডোমেইন", "SEO অপ্টিমাইজেশন", "প্রায়োরিটি সাপোর্ট", "এনালিটিক্স ড্যাশবোর্ড"],
  },
  {
    id: "business",
    name: "Business",
    namebn: "বিজনেস",
    priceMonthly: 2499,
    priceLifetime: 4999,
    pagesLimit: -1,
    features: ["Everything in Pro", "Analytics Dashboard", "Team Member Access", "Agency License", "Dedicated Support", "White Label"],
    featuresbn: ["প্রো'র সব কিছু", "এনালিটিক্স ড্যাশবোর্ড", "টিম মেম্বার অ্যাক্সেস", "এজেন্সি লাইসেন্স", "ডেডিকেটেড সাপোর্ট", "হোয়াইট লেবেল"],
  },
];

router.get("/plans", async (req, res) => {
  res.json({ plans: PLANS });
});

router.get("/current", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const [sub] = await db
    .select()
    .from(subscriptionsTable)
    .where(eq(subscriptionsTable.userId, user.id))
    .orderBy(subscriptionsTable.createdAt)
    .limit(1);

  if (!sub) {
    res.json({
      id: 0,
      userId: user.id,
      plan: user.subscriptionPlan || "free",
      status: "active",
      startedAt: user.createdAt,
      expiresAt: null,
      isLifetime: false,
      paymentMethod: null,
    });
    return;
  }

  res.json({
    id: sub.id,
    userId: sub.userId,
    plan: sub.plan,
    status: sub.status,
    startedAt: sub.startedAt,
    expiresAt: sub.expiresAt,
    isLifetime: sub.isLifetime,
    paymentMethod: sub.paymentMethod,
  });
});

router.post("/upgrade", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user) return;

  const parsed = UpgradeSubscriptionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const { userId, plan, isLifetime, paymentId } = parsed.data;

  const targetUserId = user.role === "admin" && userId ? userId : user.id;

  const expiresAt = isLifetime ? null : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

  const [sub] = await db
    .insert(subscriptionsTable)
    .values({
      userId: targetUserId,
      plan,
      status: "active",
      startedAt: new Date(),
      expiresAt,
      isLifetime: !!isLifetime,
      paymentMethod: paymentId ? "online" : null,
    })
    .returning();

  await db
    .update(usersTable)
    .set({ subscriptionPlan: plan, subscriptionExpiresAt: expiresAt, updatedAt: new Date() })
    .where(eq(usersTable.id, targetUserId));

  await db.insert(activityTable).values({
    type: "subscription_upgrade",
    description: `User upgraded to ${plan} plan`,
    userId: targetUserId,
    metadata: JSON.stringify({ plan, isLifetime }),
  });

  res.json({
    id: sub.id,
    userId: sub.userId,
    plan: sub.plan,
    status: sub.status,
    startedAt: sub.startedAt,
    expiresAt: sub.expiresAt,
    isLifetime: sub.isLifetime,
    paymentMethod: sub.paymentMethod,
  });
});

export default router;
