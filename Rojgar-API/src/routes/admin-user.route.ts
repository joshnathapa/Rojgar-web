import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authorizedMiddleware, adminMiddleware } from "../middlewares/authorized.middleware";

const adminUserRouter = Router();
const userController = new UserController();

adminUserRouter.get("/", authorizedMiddleware, adminMiddleware, userController.listUsers);
adminUserRouter.post("/", authorizedMiddleware, adminMiddleware, userController.adminCreateUser);
adminUserRouter.patch(
    "/:id/status",
    authorizedMiddleware,
    adminMiddleware,
    userController.updateStatus
);

export default adminUserRouter;
