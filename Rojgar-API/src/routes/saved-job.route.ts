import { Router } from "express";
import { SavedJobController } from "../controllers/saved-job.controller";
import { authorizedMiddleware } from "../middlewares/authorized.middleware";

const savedJobRouter = Router();
const savedJobController = new SavedJobController();

savedJobRouter.get("/", authorizedMiddleware, savedJobController.getMine);
savedJobRouter.post("/:jobId", authorizedMiddleware, savedJobController.toggle);

export default savedJobRouter;
