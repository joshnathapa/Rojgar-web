import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UserStatusToggle from "./UserStatusToggle";

const refreshMock = jest.fn();
jest.mock("next/navigation", () => ({
    useRouter: () => ({ refresh: refreshMock }),
}));

const updateUserStatusMock = jest.fn().mockResolvedValue({ success: true });
jest.mock("@/lib/api/user-admin-actions", () => ({
    updateUserStatus: (...args: any[]) => updateUserStatusMock(...args),
}));

describe("UserStatusToggle", () => {
    beforeEach(() => {
        refreshMock.mockClear();
        updateUserStatusMock.mockClear();
    });

    test('shows "Suspend" for an active user', () => {
        render(<UserStatusToggle id="user-1" status="active" />);
        expect(screen.getByRole("button", { name: "Suspend" })).toBeInTheDocument();
    });

    test('shows "Activate" for a suspended user', () => {
        render(<UserStatusToggle id="user-2" status="suspended" />);
        expect(screen.getByRole("button", { name: "Activate" })).toBeInTheDocument();
    });

    test("clicking Suspend calls updateUserStatus with the opposite status and refreshes", async () => {
        const user = userEvent.setup();
        render(<UserStatusToggle id="user-1" status="active" />);

        await user.click(screen.getByRole("button", { name: "Suspend" }));

        expect(updateUserStatusMock).toHaveBeenCalledWith("user-1", "suspended");
        expect(refreshMock).toHaveBeenCalled();
    });

    test("clicking Activate calls updateUserStatus with 'active'", async () => {
        const user = userEvent.setup();
        render(<UserStatusToggle id="user-2" status="suspended" />);

        await user.click(screen.getByRole("button", { name: "Activate" }));

        expect(updateUserStatusMock).toHaveBeenCalledWith("user-2", "active");
    });
});
