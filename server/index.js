require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Stock = require('./models/Stock');
const MarketIndex = require('./models/MarketIndex');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.get('/api/indices', async (req, res) => {
    try {
        const indices = await MarketIndex.find();
        res.json(indices);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/api/stocks', async (req, res) => {
    try {
        const { type } = req.query;
        const filter = type ? { type } : {};
        const stocks = await Stock.find(filter);
        res.json(stocks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
