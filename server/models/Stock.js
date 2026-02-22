const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
    symbol: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    change: { type: Number, required: true },
    changePercent: { type: Number, required: true },
    volume: { type: String, required: true },
    marketCap: { type: String, required: true },
    pe: { type: Number, required: true },
    type: { type: String, enum: ['gainer', 'loser', 'watchlist'], default: 'watchlist' }
}, { timestamps: true });

module.exports = mongoose.model('Stock', stockSchema);
