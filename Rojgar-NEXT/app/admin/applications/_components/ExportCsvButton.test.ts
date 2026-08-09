import {
    flattenExperience,
    flattenEducation,
    flattenCertifications,
} from "./ExportCsvButton";

describe("flattenExperience", () => {
    test("returns an empty string for no experience", () => {
        expect(flattenExperience([])).toBe("");
        expect(flattenExperience(undefined as any)).toBe("");
    });

    test("formats a single role", () => {
        expect(
            flattenExperience([{ title: "Engineer", company: "Acme", period: "2020 - 2022" }])
        ).toBe("Engineer at Acme (2020 - 2022)");
    });

    test("joins multiple roles with a pipe separator", () => {
        const result = flattenExperience([
            { title: "Engineer", company: "Acme", period: "2020 - 2022" },
            { title: "Senior Engineer", company: "Acme", period: "2022 - Present" },
        ]);
        expect(result).toBe("Engineer at Acme (2020 - 2022) | Senior Engineer at Acme (2022 - Present)");
    });
});

describe("flattenEducation", () => {
    test("returns an empty string for no education", () => {
        expect(flattenEducation([])).toBe("");
    });

    test("formats a degree entry", () => {
        expect(
            flattenEducation([{ degree: "B.S. Computer Science", school: "State University", period: "2016 - 2020" }])
        ).toBe("B.S. Computer Science, State University (2016 - 2020)");
    });
});

describe("flattenCertifications", () => {
    test("returns an empty string for no certifications", () => {
        expect(flattenCertifications([])).toBe("");
    });

    test("includes the issuer when present", () => {
        expect(flattenCertifications([{ name: "AWS Certified", issuer: "Amazon" }])).toBe(
            "AWS Certified - Amazon"
        );
    });

    test("omits the issuer separator when there's no issuer", () => {
        expect(flattenCertifications([{ name: "Self-Taught Badge" }])).toBe("Self-Taught Badge");
    });
});
