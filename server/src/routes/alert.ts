import express from 'express';
import nodemailer from 'nodemailer';
import User from '../models/User';
import Alert from '../models/Alert'; // Restore dependence
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// @desc    Send SOS Alert (Save to DB + Email)
// @route   POST /api/sos-alert
router.post('/sos-alert', async (req, res) => {
    try {
        const { userId, type, location, city, country, emergencyContacts } = req.body;

        // 1. Fetch User Details if ID provided (to get name/phone reliably)
        let userDetails = null;
        if (userId && userId !== 'guest') {
            userDetails = await User.findById(userId);
        }

        // 2. Create Alert in DB
        const newAlert = await Alert.create({
            userId: userId !== 'guest' ? userId : undefined,
            userName: userDetails ? userDetails.name : 'Unknown Guest',
            userPhone: userDetails ? userDetails.phone : 'Unknown',
            type: type || 'Voice SOS',
            status: 'active',
            location: {
                lat: location?.lat || 0,
                lng: location?.lng || 0,
                address: `${city || ''}, ${country || ''}`
            },
            emergencyContacts: emergencyContacts || []
        });

        // 3. Email Notification (Existing Logic)
        const authorities = await User.find({ role: { $in: ['police', 'hospital'] } }).select('email');
        const authorityEmails = authorities.map(u => u.email).filter(e => e);
        if (process.env.DEFAULT_ALERT_EMAIL) authorityEmails.push(process.env.DEFAULT_ALERT_EMAIL);

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: authorityEmails,
            subject: `🚨 ${type || 'SOS'} Emergency Alert – Immediate Assistance Required`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; border: 5px solid red;">
                    <h1 style="color: red; text-align: center;">🚨 ${type || 'SOS'} ALERT 🚨</h1>
                    <p><strong>Status:</strong> ACTIVE</p>
                    <p>User has triggered an emergency (5s Voice SOS).</p>
                    <hr />
                    <h3>Details:</h3>
                    <ul>
                        <li><strong>Name:</strong> ${userDetails ? userDetails.name : 'Guest'}</li>
                        <li><strong>Phone:</strong> ${userDetails ? userDetails.phone : 'N/A'}</li>
                        <li><strong>Time:</strong> ${new Date().toLocaleString()}</li>
                        <li><strong>Location:</strong> ${city || 'Unknown'}, ${country || ''}</li>
                    </ul>
                    <p><a href="https://www.google.com/maps/search/?api=1&query=${location?.lat},${location?.lng}" style="background: red; color: white; padding: 10px; text-decoration: none; border-radius: 5px; display: inline-block;">View Live Location</a></p>
                </div>
            `
        };

        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            await transporter.sendMail(mailOptions);
        }

        res.json({ status: 'success', message: 'SOS Initiated', alertId: newAlert._id });

    } catch (error: any) {
        console.error('SOS Error:', error);
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// @desc    Get Active Alerts (For Police Dashboard)
// @route   GET /api/active-alerts
router.get('/active-alerts', async (req, res) => {
    try {
        const alerts = await Alert.find({ status: 'active' }).sort({ createdAt: -1 });
        res.json(alerts);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
