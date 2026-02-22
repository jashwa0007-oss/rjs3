const mongoose = require('mongoose');

const marketIndexSchema = new mongoose.Schema({
    name: { type: String, required: true },
    symbol: { type: String, required: true, unique: true },
    value: { type: Number, required: true },
    change: { type: Number, required: true },
    changePercent: { type: Number, required: true },
    icon: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('MarketIndex', marketIndexSchema);
