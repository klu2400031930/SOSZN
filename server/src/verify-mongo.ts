
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const verify = async () => {
    try {
        console.log("Attempting connection...");
        await mongoose.connect(process.env.MONGO_URI || '');
        console.log("VERIFICATION SUCCESS: Connected to MongoDB!");
        process.exit(0);
    } catch (e: any) {
        console.error("VERIFICATION FAILED:", e.message);
        process.exit(1);
    }
};
verify();
