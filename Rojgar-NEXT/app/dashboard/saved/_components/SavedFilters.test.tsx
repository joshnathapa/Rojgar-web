import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SavedFilters from "./SavedFilters";

describe("SavedFilters", () => {
    test('"Remote" is active by default', () => {
        render(<SavedFilters />);
        const remoteButton = screen.getByRole("button", { name: "Remote" });
        expect(remoteButton.className).toMatch(/bg-success/);
    });

    test("clicking an inactive filter activates it", async () => {
        const user = userEvent.setup();
        render(<SavedFilters />);

        const fullTimeButton = screen.getByRole("button", { name: "Full-time" });
        expect(fullTimeButton.className).not.toMatch(/bg-success/);

        await user.click(fullTimeButton);
        expect(fullTimeButton.className).toMatch(/bg-success/);
    });

    test('"Clear all filters" deactivates every filter', async () => {
        const user = userEvent.setup();
        render(<SavedFilters />);

        const remoteButton = screen.getByRole("button", { name: "Remote" });
        expect(remoteButton.className).toMatch(/bg-success/);

        await user.click(screen.getByRole("button", { name: /clear all filters/i }));
        expect(remoteButton.className).not.toMatch(/bg-success/);
    });
});
