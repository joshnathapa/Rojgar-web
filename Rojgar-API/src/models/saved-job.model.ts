import mongoose, { Schema, Document } from "mongoose";

export interface ISavedJob extends Document {
    _id: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    job: mongoose.Types.ObjectId;
    createdAt: Date;
}

const SavedJobMongoSchema: Schema = new Schema<ISavedJob>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        job: { type: Schema.Types.ObjectId, ref: "Job", required: true }
    },
    { timestamps: { createdAt: true, updatedAt: false } }
);

SavedJobMongoSchema.index({ user: 1, job: 1 }, { unique: true });

export const SavedJobModel = mongoose.model<ISavedJob>("SavedJob", SavedJobMongoSchema);
