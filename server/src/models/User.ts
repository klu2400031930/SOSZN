import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    role: {
        type: String,
        enum: ['tourist', 'local', 'police', 'hospital', 'admin'],
        default: 'tourist'
    },

    // Official Role Specifics (Strict)
    stationId: { type: String, unique: true, sparse: true }, // Unique if present
    stationName: { type: String },
    departmentType: { type: String }, // 'police' or 'hospital'
    state: { type: String },
    district: { type: String },
    officerInCharge: { type: String },

    // Account Status & Security
    status: {
        type: String,
        enum: ['active', 'pending', 'suspended'],
        default: 'active' // Tourists are active by default, Officials will be pending
    },
    loginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
    lastLogin: { type: Date },

    // Citizen Specifics
    age: { type: String },
    gender: { type: String },
    country: { type: String },
    city: { type: String },
    emergencyContact1: { type: String },
    emergencyContact2: { type: String },
    bloodGroup: { type: String },
    medicalNotes: { type: String },

    // Gamification
    watchConnected: { type: Boolean, default: false },
    watchBattery: { type: Number, default: 0 },
    heartRate: { type: Number, default: 0 },
    safetyPoints: { type: Number, default: 0 },
    level: { type: String, default: 'Explorer' },
    rank: { type: Number, default: 0 }
}, {
    timestamps: true
});

// Password Hash Middleware
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Match Password Method
userSchema.methods.matchPassword = async function (enteredPassword: string) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;
