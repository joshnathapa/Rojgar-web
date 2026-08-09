// src/__tests__/setup.ts
import { connectToMongoDBTest } from "../database/mongodb";
import mongoose from "mongoose";

// Ensure all mongoose models are registered before tests run
import "../models/user.model";
import "../models/application.model";
import "../models/company.model";
import "../models/job.model";
import "../models/saved-job.model";
import "../models/person.model";

// beforeAll and afterAll are Jest lifecycle methods that run before and after
// all tests in the test suite. Here they connect to a dedicated test MongoDB
// database before any test runs, and close that connection once every test
// in the whole run has completed.
beforeAll(async () => {
    await connectToMongoDBTest();
});

afterAll(async () => {
    await mongoose.connection.close();
});
