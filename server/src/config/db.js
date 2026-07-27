const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`📡 MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`❌ Database Connection Refused: ${err.message}`);
        console.log('⚠️ Server running without database. Ensure MongoDB is active.');
    }

};

module.exports = connectDB;
