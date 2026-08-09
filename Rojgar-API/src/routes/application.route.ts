import { Router } from "express";
import { ApplicationController } from "../controllers/application.controller";
import { authorizedMiddleware, adminMiddleware } from "../middlewares/authorized.middleware";

const applicationRouter = Router();
const applicationController = new ApplicationController();

applicationRouter.post("/", authorizedMiddleware, applicationController.apply);
applicationRouter.get("/", authorizedMiddleware, applicationController.getMine);

// admin — registered before "/:id" so "admin/all" isn't swallowed by the param route
applicationRouter.get(
    "/admin/all",
    authorizedMiddleware,
    adminMiddleware,
    applicationController.getAllForAdmin
);

applicationRouter.get(
    "/:id",
    authorizedMiddleware,
    adminMiddleware,
    applicationController.getByIdForAdmin
);

applicationRouter.patch(
    "/:id",
    authorizedMiddleware,
    adminMiddleware,
    applicationController.updateStatus
);
applicationRouter.delete("/:id", authorizedMiddleware, applicationController.withdraw);

export default applicationRouter;
