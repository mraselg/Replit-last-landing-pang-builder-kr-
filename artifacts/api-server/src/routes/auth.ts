import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable } from "@workspace/db";
import { eq, or } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { RegisterUserBody, LoginUserBody } from "@workspace/api-zod";
import { activityTable } from "@workspace/db";

const router = Router();

function formatUser(user: typeof usersTable.$inferSelect) {
  return {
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
  };
}

async function createSession(userId: number) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  await db.insert(sessionsTable).values({ userId, token, expiresAt });
  return token;
}

router.post("/register", async (req, res) => {
  const parsed = RegisterUserBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }
  const { email, mobile, password, fullName } = parsed.data;

  if (!email && !mobile) {
    res.status(400).json({ error: "validation_error", message: "Email or mobile is required" });
    return;
  }

  const existing = await db
    .select()
    .from(usersTable)
    .where(
      or(
        email ? eq(usersTable.email, email) : undefined,
        mobile ? eq(usersTable.mobile, mobile) : undefined
      )
    )
    .limit(1);

  if (existing.length > 0) {
    res.status(400).json({ error: "user_exists", message: "User already exists" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const [user] = await db
    .insert(usersTable)
    .values({ email, mobile, fullName, passwordHash })
    .returning();

  await db.insert(activityTable).values({
    type: "user_signup",
    description: `New user registered: ${email || mobile}`,
    userId: user.id,
    userEmail: email,
    metadata: JSON.stringify({ plan: "free" }),
  });

  const token = await createSession(user.id);

  res.status(201).json({
    user: formatUser(user),
    token,
    isNewUser: true,
  });
});

router.post("/login", async (req, res) => {
  const parsed = LoginUserBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }
  const { identifier, password } = parsed.data;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(or(eq(usersTable.email, identifier), eq(usersTable.mobile, identifier)))
    .limit(1);

  if (!user) {
    res.status(401).json({ error: "invalid_credentials", message: "Invalid email/mobile or password" });
    return;
  }

  if (user.status === "suspended") {
    res.status(403).json({ error: "account_suspended", message: "Your account has been suspended" });
    return;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "invalid_credentials", message: "Invalid email/mobile or password" });
    return;
  }

  const token = await createSession(user.id);

  res.json({
    user: formatUser(user),
    token,
    isNewUser: false,
  });
});

router.post("/logout", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7);
    await db.delete(sessionsTable).where(eq(sessionsTable.token, token));
  }
  res.json({ message: "Logged out successfully" });
});

router.get("/me", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "unauthorized", message: "Authentication required" });
    return;
  }
  const token = authHeader.slice(7);

  const [session] = await db
    .select()
    .from(sessionsTable)
    .where(eq(sessionsTable.token, token))
    .limit(1);

  if (!session || session.expiresAt < new Date()) {
    res.status(401).json({ error: "unauthorized", message: "Invalid or expired token" });
    return;
  }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, session.userId)).limit(1);

  if (!user) {
    res.status(401).json({ error: "unauthorized", message: "User not found" });
    return;
  }

  res.json(formatUser(user));
});

export default router;
