import { UserMongoRepository } from "../../../repositories/user.repository";
import { UserModel } from "../../../models/user.model";

describe("Unit Test: UserMongoRepository", () => {
    const userRepository = new UserMongoRepository();

    const userData: any = {
        username: "testuser_repo",
        email: "repo-user@example.com",
        firstName: "Repo",
        lastName: "User",
        password: "password123",
        role: "user",
    };

    afterAll(async () => {
        await UserModel.deleteMany({ email: userData.email });
    });

    test("should create a new user", async () => {
        const createdUser = await userRepository.createUser(userData);
        expect(createdUser).toBeDefined();
        expect(createdUser).toHaveProperty("_id");
        expect(createdUser.username).toBe(userData.username);
        expect(createdUser.email).toBe(userData.email);
        // status should default to "active" even though we never set it
        expect((createdUser as any).status).toBe("active");
    });

    test("should find the user by email", async () => {
        const found = await userRepository.getUserByEmail(userData.email);
        expect(found).not.toBeNull();
        expect(found?.username).toBe(userData.username);
    });

    test("should return null for a non-existent email", async () => {
        const found = await userRepository.getUserByEmail("does-not-exist@example.com");
        expect(found).toBeNull();
    });

    test("update() should only change the fields provided ($set behavior)", async () => {
        const existing = await userRepository.getUserByEmail(userData.email);
        const updated = await userRepository.update(String(existing!._id), {
            phoneNumber: "1234567890",
        } as any);

        expect(updated).not.toBeNull();
        expect(updated?.phoneNumber).toBe("1234567890");
        // fields we didn't touch must survive the update untouched
        expect(updated?.email).toBe(userData.email);
        expect(updated?.username).toBe(userData.username);
    });
});
