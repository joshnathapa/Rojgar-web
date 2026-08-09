import mongoose, { Schema, Document } from "mongoose";
import { CompanyType } from "../types/company.type";

export interface ICompany extends CompanyType, Document {
    _id: mongoose.Types.ObjectId;
    code: string; // short display id, e.g. "TN-9920"
    createdAt: Date;
    updatedAt: Date;
}

const CompanyMongoSchema: Schema = new Schema<ICompany>(
    {
        name: { type: String, required: true },
        industry: { type: String, required: true },
        contactEmail: { type: String, required: true },
        contactPhone: { type: String },
        website: { type: String },
        status: { type: String, enum: ["Active", "Inactive", "Pending"], default: "Pending" },
        logoUrl: { type: String },
        code: { type: String, unique: true }
    },
    { timestamps: true }
);

// derive a short display code like "TN-9920" from the name + a random suffix
CompanyMongoSchema.pre("validate", function () {
    if (!this.code) {
        const initials = (this.name as string)
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase())
            .join("");
        const suffix = Math.floor(1000 + Math.random() * 9000);
        this.code = `${initials || "CO"}-${suffix}`;
    }
});

export const CompanyModel = mongoose.model<ICompany>("Company", CompanyMongoSchema);
