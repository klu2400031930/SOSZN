import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false }, // Can be guest sometimes? spec says "capture login credentials", so presumably logged in.
    userName: { type: String }, // Snapshot for speed
    userPhone: { type: String },
    type: { type: String, enum: ['SOS', 'Voice SOS'], default: 'SOS' },
    status: { type: String, enum: ['active', 'resolved'], default: 'active' },
    location: {
        lat: { type: Number },
        lng: { type: Number },
        address: { type: String } // City/Country
    },
    emergencyContacts: [{ type: String }],
    timestamp: { type: Date, default: Date.now }
}, {
    timestamps: true
});

const Alert = mongoose.model('Alert', alertSchema);

export default Alert;
