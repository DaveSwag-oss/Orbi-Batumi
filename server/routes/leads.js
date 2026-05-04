const express = require('express');
const router = express.Router();
const { isAuth } = require('../middleware/auth');
const Lead = require('../models/Lead');

router.post('/invest-plan', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ success: false, message: 'Email is required' });
        }
        const newLead = new Lead(req.body);
        await newLead.save();
        console.log(`👤 New Lead Saved: ${email}`);
        res.status(200).json({ success: true, message: 'Saved to Database' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/secret-view', isAuth, async (req, res) => {
    try {
        const leads = await Lead.find().sort({ date: -1 });
        res.json(leads);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', isAuth, async (req, res) => {
    try {
        await Lead.findByIdAndDelete(req.params.id);
        console.log(`✅ Lead deleted: ${req.params.id}`);
        res.status(200).json({ success: true, message: 'Lead deleted' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;