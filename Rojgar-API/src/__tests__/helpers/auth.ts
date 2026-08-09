import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { UserModel } from "../../models/user.model";
import { SECRET_KEY } from "../../configs/constant";

let counter = 0;

/**
 * Creates a real user document directly in the test DB and returns a valid
 * bearer token for it, so integration tests can exercise authenticated /
 * admin-only routes without re-running the full register+login flow.
 */
export async function createAuthedUser(role: "user" | "admin" = "user") {
    counter += 1;
    const email = `helper-${role}-${Date.now()}-${counter}@example.com`;
    const password = await bcryptjs.hash("password123", 10);

    const user = await UserModel.create({
        firstName: "Helper",
        lastName: role === "admin" ? "Admin" : "User",
        email,
        username: `helper_${role}_${Date.now()}_${counter}`,
        password,
        role,
    });

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, SECRET_KEY, {
        expiresIn: "1d",
    });

    return { user, token, email };
}

export async function cleanupHelperUsers() {
    await UserModel.deleteMany({ email: /^helper-/ });
}
