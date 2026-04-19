const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/orbi_db')
    .then(() => console.log('✅ MongoDB Connected...'))
    .catch(err => console.log('❌ DB Connection Error:', err));
const LeadSchema = new mongoose.Schema({
    email: { type: String, required: true },
    whatsapp: String,
    amount: String,
    goal: String,
    date: { type: Date, default: Date.now }
});

const Lead = mongoose.model('Lead', LeadSchema);
app.post('/api/invest-plan', async (req, res) => {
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
        console.error('Save Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/leads/secret-view', async (req, res) => {
    try {
        const leads = await Lead.find().sort({ date: -1 }); 
        res.json(leads);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const path = require('path');

app.use(express.static(path.join(__dirname, '/'))); 

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

app.delete('/api/leads/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Lead.findByIdAndDelete(id);
        
        console.log(`🗑️ Lead deleted: ${id}`);
        res.status(200).json({ success: true, message: 'Lead deleted' });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});