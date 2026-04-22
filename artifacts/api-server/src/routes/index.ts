import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import usersRouter from "./users";
import pagesRouter from "./pages";
import templatesRouter from "./templates";
import subscriptionsRouter from "./subscriptions";
import paymentsRouter from "./payments";
import adminRouter from "./admin";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/users", usersRouter);
router.use("/pages", pagesRouter);
router.use("/templates", templatesRouter);
router.use("/subscriptions", subscriptionsRouter);
router.use("/payments", paymentsRouter);
router.use("/admin", adminRouter);
router.use("/stats", statsRouter);

export default router;
