import { Router } from "express";
import { JobController } from "../controllers/job.controller";
import { authorizedMiddleware, adminMiddleware } from "../middlewares/authorized.middleware";

const jobRouter = Router();
const jobController = new JobController();

// public
jobRouter.get("/", jobController.getJobs);

// admin — registered before "/:id" so "admin/all" isn't swallowed by the param route
jobRouter.get("/admin/all", authorizedMiddleware, adminMiddleware, jobController.getJobsForAdmin);

jobRouter.get("/:id", jobController.getJobById);

// admin / employer only
jobRouter.post("/", authorizedMiddleware, adminMiddleware, jobController.createJob);
jobRouter.put("/:id", authorizedMiddleware, adminMiddleware, jobController.updateJob);
jobRouter.delete("/:id", authorizedMiddleware, adminMiddleware, jobController.deleteJob);

export default jobRouter;
