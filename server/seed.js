require('dotenv').config();
const mongoose = require('mongoose');
const Stock = require('./models/Stock');
const MarketIndex = require('./models/MarketIndex');

const indices = [
    { name: 'Nifty 50', symbol: 'NIFTY50', value: 24512.50, change: 285.30, changePercent: 1.18, icon: '📈' },
    { name: 'Sensex', symbol: 'SENSEX', value: 81234.65, change: 890.50, changePercent: 1.11, icon: '📊' },
    { name: 'BankNifty', symbol: 'BANKNIFTY', value: 52340.25, change: 450.75, changePercent: 0.87, icon: '🏦' },
];

const stocks = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 3245.50, change: 125.50, changePercent: 4.03, volume: '1.2Cr', marketCap: '₹15.2L Cr', pe: 28.5, type: 'gainer' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3834.75, change: 98.25, changePercent: 2.63, volume: '45L', marketCap: '₹14.1L Cr', pe: 32.1, type: 'gainer' },
    { symbol: 'MARUTI', name: 'Maruti Suzuki India', price: 8934.25, change: -245.75, changePercent: -2.68, volume: '32L', marketCap: '₹1.22L Cr', pe: 12.3, type: 'loser' },
    { symbol: 'SBIN', name: 'State Bank of India', price: 725.50, change: 18.25, changePercent: 2.58, volume: '4.2Cr', marketCap: '₹5.8L Cr', pe: 13.4, type: 'watchlist' }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        await MarketIndex.deleteMany({});
        await Stock.deleteMany({});

        await MarketIndex.insertMany(indices);
        await Stock.insertMany(stocks);

        console.log('Database Seeded!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
