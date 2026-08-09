import mongoose, { Schema, Document } from "mongoose";
import { JobType } from "../types/job.type";

export interface IJob extends JobType, Document {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const BenefitMongoSchema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true }
    },
    { _id: false }
);

const JobMongoSchema: Schema = new Schema<IJob>(
    {
        title: { type: String, required: true },
        company: { type: String, required: true },
        companyId: { type: Schema.Types.ObjectId, ref: "Company" },
        department: { type: String },
        team: { type: String },
        category: { type: String },
        location: { type: String, required: true },
        salaryMin: { type: Number },
        salaryMax: { type: Number },
        salaryLabel: { type: String },
        type: {
            type: String,
            enum: ["Full-time", "Part-time", "Contract", "Remote", "Internship"],
            required: true
        },
        skills: { type: [String], default: [] },
        description: { type: String },
        about: { type: [String], default: [] },
        requirements: { type: [String], default: [] },
        benefits: { type: [BenefitMongoSchema], default: [] },
        openPositions: { type: Number, default: 1 },
        deadline: { type: Date },
        address: { type: String },
        urgent: { type: Boolean, default: false },
        status: { type: String, enum: ["Draft", "Published", "Closed"], default: "Published" },
        postedBy: { type: Schema.Types.ObjectId, ref: "User" }
    },
    { timestamps: true }
);

JobMongoSchema.index({ title: "text", company: "text", skills: "text" });

export const JobModel = mongoose.model<IJob>("Job", JobMongoSchema);
