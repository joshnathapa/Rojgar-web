import { UserController } from "../controllers/user.controller";
import { Router } from "express";
import { authorizedMiddleware } from "../middlewares/authorized.middleware";
import { uploads } from "../middlewares/upload.middleware";

const userRouter = Router();
const userController = new UserController();

userRouter.post("/register", userController.createUser);
userRouter.post("/login", userController.loginUser);
userRouter.post("/forgot-password", userController.forgotPassword);
userRouter.post("/reset-password", userController.resetPassword);

userRouter.get(
    "/whoami",
    authorizedMiddleware, // user should be logged in -> req.user
    userController.whoami
);

userRouter.put(
    "/update",
    authorizedMiddleware,
    uploads.single("profileImage"), // multer -> req.file
    userController.updateUser
);

userRouter.put(
    "/resume",
    authorizedMiddleware,
    userController.updateResume
);

export default userRouter;
