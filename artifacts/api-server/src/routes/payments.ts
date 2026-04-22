import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable, paymentsTable, subscriptionsTable, activityTable } from "@workspace/db";
import { eq, and, count, sum } from "drizzle-orm";
import { InitiatePaymentBody, VerifyPaymentBody, ListPaymentsQueryParams } from "@workspace/api-zod";
import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";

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

router.post("/initiate", async (req, res) => {
  const parsed = InitiatePaymentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const { planId, paymentMethod, amount, isLifetime } = parsed.data;

  const paymentId = `PAY-${Date.now()}-${randomBytes(4).toString("hex").toUpperCase()}`;

  const methodInstructions: Record<string, string> = {
    bkash: `Send ৳${amount} to 01712-345678 via bKash. Use "Send Money" option. Keep your transaction ID.`,
    nagad: `Send ৳${amount} to 01712-345678 via Nagad. Use "Send Money" option. Keep your transaction ID.`,
    rocket: `Send ৳${amount} to 01712-345678 via Rocket. Use "Send Money" option. Keep your transaction ID.`,
    card: `You will be redirected to a secure payment gateway to complete your card payment.`,
  };

  await db.insert(paymentsTable).values({
    id: paymentId,
    planId,
    method: paymentMethod,
    amount,
    status: "pending",
    isLifetime: !!isLifetime,
  });

  await db.insert(activityTable).values({
    type: "payment",
    description: `Payment initiated: ${planId} plan via ${paymentMethod}`,
    metadata: JSON.stringify({ paymentId, planId, method: paymentMethod, amount }),
  });

  res.json({
    paymentId,
    status: "pending",
    redirectUrl: null,
    instructions: methodInstructions[paymentMethod] || null,
    amount,
    method: paymentMethod,
  });
});

router.post("/:paymentId/verify", async (req, res) => {
  const { paymentId } = req.params;

  const [payment] = await db.select().from(paymentsTable).where(eq(paymentsTable.id, paymentId)).limit(1);
  if (!payment) {
    res.status(404).json({ error: "not_found", message: "Payment not found" });
    return;
  }

  const parsed = VerifyPaymentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const { mobile, email, password, confirmPassword, fullName, transactionId } = parsed.data;

  if (confirmPassword && password !== confirmPassword) {
    res.status(400).json({ error: "validation_error", message: "Passwords do not match" });
    return;
  }

  let userId: number;
  let isNewUser = false;
  let authToken: string;

  const identifier = email || mobile;
  if (!identifier) {
    res.status(400).json({ error: "validation_error", message: "Email or mobile is required" });
    return;
  }

  const { or } = await import("drizzle-orm");
  const existing = await db
    .select()
    .from(usersTable)
    .where(or(email ? eq(usersTable.email, email) : undefined, mobile ? eq(usersTable.mobile, mobile) : undefined))
    .limit(1);

  if (existing.length > 0) {
    const user = existing[0];
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "invalid_credentials", message: "Invalid password" });
      return;
    }
    userId = user.id;
    isNewUser = false;
  } else {
    const passwordHash = await bcrypt.hash(password, 10);
    const [newUser] = await db
      .insert(usersTable)
      .values({ email, mobile, fullName, passwordHash, subscriptionPlan: payment.planId })
      .returning();
    userId = newUser.id;
    isNewUser = true;
  }

  if (transactionId) {
    await db.update(paymentsTable).set({ transactionId, status: "completed", userId }).where(eq(paymentsTable.id, paymentId));
  } else {
    await db.update(paymentsTable).set({ status: "completed", userId }).where(eq(paymentsTable.id, paymentId));
  }

  const expiresAt = payment.isLifetime ? null : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
  await db.insert(subscriptionsTable).values({
    userId,
    plan: payment.planId,
    status: "active",
    startedAt: new Date(),
    expiresAt,
    isLifetime: payment.isLifetime,
    paymentMethod: payment.method,
  });

  await db.update(usersTable)
    .set({ subscriptionPlan: payment.planId, subscriptionExpiresAt: expiresAt, updatedAt: new Date() })
    .where(eq(usersTable.id, userId));

  const token = randomBytes(32).toString("hex");
  const tokenExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const { sessionsTable: sessions } = await import("@workspace/db");
  await db.insert(sessions).values({ userId, token, expiresAt: tokenExpiresAt });

  await db.insert(activityTable).values({
    type: "payment",
    description: `Payment completed: ${payment.planId} plan via ${payment.method}`,
    userId,
    metadata: JSON.stringify({ paymentId, plan: payment.planId }),
  });

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1);

  res.json({
    user: {
      id: user.id,
      email: user.email,
      mobile: user.mobile,
      fullName: user.fullName,
      role: user.role,
      status: user.status,
      subscriptionPlan: user.subscriptionPlan,
      subscriptionExpiresAt: user.subscriptionExpiresAt,
      pagesCount: 0,
      createdAt: user.createdAt,
    },
    token,
    isNewUser,
  });
});

router.get("/", async (req, res) => {
  const user = await getSessionUser(req, res);
  if (!user || user.role !== "admin") {
    res.status(403).json({ error: "forbidden", message: "Admin access required" });
    return;
  }

  const params = ListPaymentsQueryParams.safeParse(req.query);
  const { page = 1, limit = 20, status } = params.success ? params.data : {};

  const conditions = status ? [eq(paymentsTable.status, status)] : [];

  const [{ total }] = await db
    .select({ total: count() })
    .from(paymentsTable)
    .where(conditions.length > 0 ? conditions[0] : undefined);

  const [{ totalRev }] = await db
    .select({ totalRev: sum(paymentsTable.amount) })
    .from(paymentsTable)
    .where(eq(paymentsTable.status, "completed"));

  const payments = await db
    .select()
    .from(paymentsTable)
    .where(conditions.length > 0 ? conditions[0] : undefined)
    .limit(Number(limit))
    .offset((Number(page) - 1) * Number(limit))
    .orderBy(paymentsTable.createdAt);

  res.json({
    payments: payments.map((p) => ({
      id: p.id,
      userId: p.userId,
      userEmail: p.userEmail,
      userMobile: p.userMobile,
      planId: p.planId,
      method: p.method,
      amount: p.amount,
      transactionId: p.transactionId,
      status: p.status,
      isLifetime: p.isLifetime,
      createdAt: p.createdAt,
    })),
    total: Number(total),
    page: Number(page),
    totalRevenue: Number(totalRev) || 0,
  });
});

export default router;
