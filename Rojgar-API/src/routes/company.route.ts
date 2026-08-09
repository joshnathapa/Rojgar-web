import { Router } from "express";
import { CompanyController } from "../controllers/company.controller";
import { authorizedMiddleware, adminMiddleware } from "../middlewares/authorized.middleware";
import { uploads } from "../middlewares/upload.middleware";

const companyRouter = Router();
const companyController = new CompanyController();

companyRouter.use(authorizedMiddleware, adminMiddleware); // every company route is admin-only

companyRouter.get("/", companyController.getCompanies);
companyRouter.post("/", uploads.single("logo"), companyController.createCompany);
companyRouter.get("/:id", companyController.getCompanyById);
companyRouter.put("/:id", uploads.single("logo"), companyController.updateCompany);
companyRouter.delete("/:id", companyController.deleteCompany);

export default companyRouter;
