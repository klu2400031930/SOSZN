import express from 'express';
import User from '../models/User';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';

const router = express.Router();

// Rate Limiting (Brute Force Protection)
const loginLimiter = rateLimit({
    windowMs: 1000, // 1 second (effectively disabled for human users)
    limit: 1000,
    message: 'Too many login attempts, please wait a moment.',
    standardHeaders: true,
    legacyHeaders: false,
});

// Generate JWT Helper
const generateToken = (id: string, role: string) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret_do_not_use_prod', {
        expiresIn: '30d', // In prod, make this short (15m) and use refresh tokens
    });
};

// @desc    Register a new user (Official or Citizen)
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const {
            name, email, password, phone, role,
            // Official Fields
            stationId, stationName, state, district, officerInCharge,
            // Citizen Fields
            age, gender, country, city, emergencyContact1, emergencyContact2
        } = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({ message: 'Please fill in all required fields' });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        let userStatus = 'active'; // Citizen default

        // Strict Official Registration Logic
        let finalStationId = stationId;

        if (role === 'police' || role === 'hospital' || role === 'admin') {
            if ((role !== 'admin') && (!stationName || !state || !district)) {
                return res.status(400).json({ message: 'All official station details are required' });
            }

            // Auto-Generate Station ID if not provided
            if (!finalStationId) {
                let prefix = 'POL';
                if (role === 'hospital') prefix = 'HOS';
                if (role === 'admin') prefix = 'ADM';

                const randomNum = Math.floor(1000 + Math.random() * 9000); // 4 Digit Random
                finalStationId = `${prefix}-${randomNum}`;
            }

            // Check Unique Station ID
            const stationExists = await User.findOne({ stationId: finalStationId });
            if (stationExists) {
                return res.status(400).json({ message: 'System Error: Generated ID collision. Please try again.' });
            }

            if (role === 'admin') {
                // First Admin is Active, others Pending
                const adminCount = await User.countDocuments({ role: 'admin' });
                userStatus = adminCount === 0 ? 'active' : 'pending';
            } else {
                userStatus = 'pending'; // Officials require approval
            }
        }

        const user = await User.create({
            name, email, password, phone, role, status: userStatus,
            stationId: finalStationId, stationName, state, district, officerInCharge, departmentType: role,
            age, gender, country, city, emergencyContact1, emergencyContact2
        });

        if (user) {
            // Officials don't get a token immediately if pending
            if (userStatus === 'pending') {
                res.status(201).json({
                    _id: user._id,
                    name: user.name,
                    role: user.role,
                    status: 'pending',
                    stationId: user.stationId, // Return the generated ID
                    message: 'Account created. Verification pending approval.'
                });
            } else {
                res.status(201).json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    status: 'active',
                    stationId: user.stationId,
                    token: generateToken(user._id.toString(), user.role)
                });
            }
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }

    } catch (error: any) {
        console.error(error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
router.post('/login', loginLimiter, async (req, res) => {
    try {
        const { email, password, stationId, role } = req.body;

        // Find User
        let user;
        if (role === 'police' || role === 'hospital' || role === 'admin') {
            if (!password || (!stationId && !email)) {
                return res.status(400).json({ message: 'Please provide ID/Email and Password' });
            }
            // Allow login by Station ID OR Email
            if (stationId) {
                user = await User.findOne({ stationId });
            } else {
                user = await User.findOne({ email });
            }
        } else {
            if (!email || !password) {
                return res.status(400).json({ message: 'Please provide Email and Password' });
            }
            user = await User.findOne({ email });
        }

        if (user && (await (user as any).matchPassword(password))) {

            // Check Account Status
            if (user.status === 'suspended') {
                return res.status(403).json({ message: 'Account suspended. Contact Administrator.' });
            }
            if (user.status === 'pending') {
                return res.status(403).json({ message: 'Account approval pending. Please wait for verification.' });
            }

            // Reset Login Attempts (if we tracked them)
            // Save Last Login
            user.lastLogin = new Date();
            await user.save();

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                stationId: user.stationId,
                status: user.status,
                token: generateToken(user._id.toString(), user.role),

                // Citizen Data
                watchConnected: user.watchConnected,
                watchBattery: user.watchBattery
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }

    } catch (error: any) {
        console.error(error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
});

export default router;
