import { timeAgo, formatDeadline } from "@/lib/format";

describe("timeAgo", () => {
    test('returns "just now" for a timestamp less than a minute old', () => {
        expect(timeAgo(new Date(Date.now() - 10 * 1000))).toBe("just now");
    });

    test("returns singular minute correctly", () => {
        expect(timeAgo(new Date(Date.now() - 1 * 60 * 1000))).toBe("1 minute ago");
    });

    test("returns plural minutes correctly", () => {
        expect(timeAgo(new Date(Date.now() - 5 * 60 * 1000))).toBe("5 minutes ago");
    });

    test("returns singular hour correctly", () => {
        expect(timeAgo(new Date(Date.now() - 1 * 60 * 60 * 1000))).toBe("1 hour ago");
    });

    test("returns plural hours correctly", () => {
        expect(timeAgo(new Date(Date.now() - 3 * 60 * 60 * 1000))).toBe("3 hours ago");
    });

    test("returns plural days correctly", () => {
        expect(timeAgo(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000))).toBe("2 days ago");
    });
});

describe("formatDeadline", () => {
    test("returns an em dash when no date is given", () => {
        expect(formatDeadline(undefined)).toBe("—");
    });

    test("formats a date as 'Mon DD, YYYY'", () => {
        expect(formatDeadline("2026-03-15")).toBe("Mar 15, 2026");
    });
});
