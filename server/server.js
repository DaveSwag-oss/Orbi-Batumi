const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const passport = require('./config/passport');
const path = require('path');
const validator = require('validator');
const helmet = require('helmet');
require('dotenv').config();

const rateLimit = require('express-rate-limit');

const formLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: { success: false, message: 'Too many requests' }
});

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(session({
    secret: process.env.SESSION_SECRET || 'orbi-secret',
    resave: false,
    saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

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

app.use('/auth', require('./routes/auth'));

app.use(express.static(path.join(__dirname, '../client')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.get('/admin', require('./middleware/auth').isAuth, (req, res) => {
    res.sendFile(path.join(__dirname, '../client/Admin.html'));
});

app.get('/asset', require('./middleware/auth').isAuth, (req, res) => {
    res.sendFile(path.join(__dirname, '../client/asset.html'));
});

app.post('/api/invest-plan', formLimiter, async (req, res) => {
    try {
        const { email } = req.body;
        if (!email || !validator.isEmail(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email' });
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

app.get('/api/leads/secret-view', require('./middleware/auth').isAuth, async (req, res) => {
    try {
        const leads = await Lead.find().sort({ date: -1 });
        res.json(leads);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/leads/:id', require('./middleware/auth').isAuth, async (req, res) => {
    try {
        const { id } = req.params;
        await Lead.findByIdAndDelete(id);

        console.log(`✅ Lead deleted: ${id}`);
        res.status(200).json({ success: true, message: 'Lead deleted' });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});