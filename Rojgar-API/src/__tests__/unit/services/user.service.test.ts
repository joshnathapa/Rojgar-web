import { UserService } from "../../../services/user.service";
import { UserModel } from "../../../models/user.model";
import bcryptjs from "bcryptjs";

describe("Unit Test: UserService", () => {
    const userService = new UserService();
    const email = "service-user@example.com";

    afterAll(async () => {
        await UserModel.deleteMany({ email });
    });

    test("createUser should hash the password before storing it", async () => {
        const user = await userService.createUser({
            firstName: "Service",
            lastName: "Test",
            email,
            username: "service_test_user",
            password: "plaintext123",
            role: "user",
        } as any);

        expect(user.password).not.toBe("plaintext123");
        const matches = await bcryptjs.compare("plaintext123", user.password);
        expect(matches).toBe(true);
    });

    test("createUser should reject a duplicate email", async () => {
        await expect(
            userService.createUser({
                firstName: "Dup",
                lastName: "Email",
                email, // same email as above
                username: "service_test_user_dup",
                password: "password123",
                role: "user",
            } as any)
        ).rejects.toThrow("Email already exists");
    });

    test("createUser should reject a duplicate username", async () => {
        await expect(
            userService.createUser({
                firstName: "Dup",
                lastName: "Username",
                email: "another-" + email,
                username: "service_test_user", // same username as first test
                password: "password123",
                role: "user",
            } as any)
        ).rejects.toThrow("Username already exists");
    });

    test("loginUser should reject a non-existent email", async () => {
        await expect(
            userService.loginUser({ email: "nope-" + email, password: "whatever" } as any)
        ).rejects.toThrow("Invalid email");
    });

    test("loginUser should reject the wrong password", async () => {
        await expect(
            userService.loginUser({ email, password: "wrong-password" } as any)
        ).rejects.toThrow("Invalid password");
    });

    test("loginUser should return a token for correct credentials", async () => {
        const result = await userService.loginUser({ email, password: "plaintext123" } as any);
        expect(result).toHaveProperty("token");
        expect(result.user.email).toBe(email);
    });

    test("loginUser should reject a suspended account", async () => {
        const user = await UserModel.findOne({ email });
        (user as any).status = "suspended";
        await user!.save();

        await expect(
            userService.loginUser({ email, password: "plaintext123" } as any)
        ).rejects.toThrow("suspended");

        (user as any).status = "active";
        await user!.save();
    });

    test("updateResume should persist resume fields", async () => {
        const user = await UserModel.findOne({ email });
        const updated = await userService.updateResume(String(user!._id), {
            title: "QA Engineer",
            summary: "Loves finding edge cases.",
            skills: ["Testing", "Jest"],
            tools: [],
            experience: [],
            education: [],
            languages: [],
            certifications: [],
            awards: [],
        } as any);

        expect(updated.resume?.title).toBe("QA Engineer");
        expect(updated.resume?.skills).toContain("Testing");
    });

    test("updateStatus should suspend and then reactivate a user", async () => {
        const user = await UserModel.findOne({ email });
        const suspended = await userService.updateStatus(String(user!._id), {
            status: "suspended",
        } as any);
        expect((suspended as any).status).toBe("suspended");

        const reactivated = await userService.updateStatus(String(user!._id), {
            status: "active",
        } as any);
        expect((reactivated as any).status).toBe("active");
    });
});
