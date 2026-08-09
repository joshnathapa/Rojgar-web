import { Router } from "express";
import { AdminStatsController } from "../controllers/admin-stats.controller";
import { authorizedMiddleware, adminMiddleware } from "../middlewares/authorized.middleware";

const adminStatsRouter = Router();
const adminStatsController = new AdminStatsController();

adminStatsRouter.use(authorizedMiddleware, adminMiddleware);
adminStatsRouter.get("/dashboard", adminStatsController.getDashboardStats);
adminStatsRouter.get("/reports", adminStatsController.getReportsStats);

export default adminStatsRouter;
