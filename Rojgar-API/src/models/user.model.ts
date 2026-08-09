import mongoose, { Schema, Document } from "mongoose";
import { UserType } from "../types/user.type";

export interface IUser extends UserType, Document {
    // can add mongo related attr
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
const ResumeMongoSchema = new Schema(
    {
        title: { type: String },
        location: { type: String },
        summary: { type: String },
        skills: { type: [String], default: [] },
        tools: { type: [String], default: [] },
        experience: [
            {
                title: { type: String, required: true },
                company: { type: String, required: true },
                period: { type: String, required: true },
                bullets: { type: [String], default: [] }
            }
        ],
        education: [
            {
                degree: { type: String, required: true },
                school: { type: String, required: true },
                period: { type: String, required: true }
            }
        ],
        languages: [
            {
                name: { type: String, required: true },
                level: { type: String, required: true }
            }
        ],
        certifications: [
            {
                name: { type: String, required: true },
                issuer: { type: String }
            }
        ],
        awards: { type: [String], default: [] }
    },
    { _id: false }
);

const UserMongoSchema: Schema = new Schema<IUser>(
    {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        username: { type: String, required: true, unique: true },
        phoneNumber: { type: String },
        password: { type: String, required: true },
        role: { type: String, enum: ["admin", "user"], default: "user" },
        status: { type: String, enum: ["active", "suspended"], default: "active" },
        imageUrl: { type: String },
        resume: { type: ResumeMongoSchema, default: () => ({}) }
    },
    {
        timestamps: true // createdAt and updatedAt will be automatically added and managed by mongoose
    }
);

UserMongoSchema.index(
    { phoneNumber: 1 },
    {
        unique: true,
        partialFilterExpression: { phoneNumber: { $exists: true, $ne: null } },
        name: "phoneNumber_unique"
    }
);

export const UserModel = mongoose.model<IUser>
(
    "User", // db.users -> Model Name "User"
    UserMongoSchema
);