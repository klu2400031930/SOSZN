import express from 'express';
import User from '../models/User';

const router = express.Router();

// @desc    Get all pending users
// @route   GET /api/admin/pending
router.get('/pending', async (req, res) => {
    try {
        const pendingUsers = await User.find({ status: 'pending' }).select('-password');
        res.json(pendingUsers);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Approve a user
// @route   PUT /api/admin/approve/:id
router.put('/approve/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.status = 'active';
            await user.save();
            res.json({ message: 'User approved successfully', user });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Reject a user (delete)
// @route   DELETE /api/admin/reject/:id
router.delete('/reject/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            await user.deleteOne();
            res.json({ message: 'User rejected and removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
