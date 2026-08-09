import mongoose, { Schema, Document } from "mongoose";
import { APPLICATION_STATUSES, APPLICATION_SOURCES } from "../types/application.type";

export interface IApplication extends Document {
    _id: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    job: mongoose.Types.ObjectId;
    status: (typeof APPLICATION_STATUSES)[number];
    source: (typeof APPLICATION_SOURCES)[number];
    nextStep?: string;
    nextStepDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const ApplicationMongoSchema: Schema = new Schema<IApplication>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        job: { type: Schema.Types.ObjectId, ref: "Job", required: true },
        status: { type: String, enum: APPLICATION_STATUSES, default: "Applied" },
        source: { type: String, enum: APPLICATION_SOURCES, default: "Direct Job Board" },
        nextStep: { type: String },
        nextStepDate: { type: Date }
    },
    { timestamps: true }
);

// a user can only apply to a given job once
ApplicationMongoSchema.index({ user: 1, job: 1 }, { unique: true });

export const ApplicationModel = mongoose.model<IApplication>(
    "Application",
    ApplicationMongoSchema
);
