const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const { 
    securityHeaders, 
    apiLimiter, 
    corsOptions, 
    nosqlInjection, 
    xssSanitizer 
} = require('./middleware/security');

// Load env vars
dotenv.config();

// Connect to database
const connectDB = require('./config/db');
connectDB();

const app = express();

// 1. Basic Middleware
app.use(express.json({ limit: '10kb' })); // Body parser with limit to prevent DDoS
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// 2. Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// 3. Security Middleware (The Shield)
app.use(securityHeaders); // Secure Headers
app.use(cors(corsOptions)); // CORS
app.use(nosqlInjection); // NoSQL Injection protection
app.use(xssSanitizer); // XSS Sanitization
app.use('/api', apiLimiter); // Rate Limiting for all API routes

// 4. Routes
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/gallery', require('./routes/gallery'));

// 5. Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Secure Server is Running' });
});

// 6. 404 Handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Resource not found' });
});

// 7. Global Error Handler (Don't leak stack traces in prod)
app.use((err, req, res, next) => {
    console.error(err.stack);
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? 'Internal Server Error' : err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`
    🛡️  Secure Server running in ${process.env.NODE_ENV} mode on port ${PORT}
    🚀  Health Check: http://localhost:${PORT}/health
    `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`⚠️ Unhandled Rejection: ${err.message}`);
    // We don't exit here to allow the server to stay alive for health checks
});

