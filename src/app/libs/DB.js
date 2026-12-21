import mongoose from "mongoose";

const MONGODB_URI = "mongodb://localhost:27017/cafe";

export async function connectToDB() {
    try {
        mongoose.connect(MONGODB_URI);
    } catch (error) {
        console.error(error);
        throw error;
    }
}