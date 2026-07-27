const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const cors = require('cors');
const { JSDOM } = require('jsdom');
const createDOMPurify = require('dompurify');

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

// 1. Helmet for Security Headers
const securityHeaders = helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://checkout.razorpay.com"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdnjs.cloudflare.com"],
            imgSrc: ["'self'", "data:", "https://i.imgur.com", "https://www.transparenttextures.com"],
            connectSrc: ["'self'", "https://lntbhfiv.api.sanity.io", "https://api.razorpay.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
            objectSrc: ["'none'"],
            mediaSrc: ["'self'"],
            frameSrc: ["'self'", "https://www.google.com", "https://api.razorpay.com"],
        },

    },
    crossOriginEmbedderPolicy: false,
});

// 2. Rate Limiting to prevent Brute Force & DDoS
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again after 15 minutes',
    standardHeaders: true,
    legacyHeaders: false,
});

// 3. Auth Rate Limiter (Stricter for login/register)
const authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 10, // Limit each IP to 10 login attempts per hour
    message: 'Too many login attempts, please try again after an hour',
    standardHeaders: true,
    legacyHeaders: false,
});

// 4. CORS Configuration
const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    optionsSuccessStatus: 200,
    credentials: true, // Allow cookies
};

// 5. NoSQL Injection Protection (Custom Safe Implementation)
const nosqlInjection = (req, res, next) => {
    const sanitize = (obj) => {
        if (obj instanceof Object) {
            for (let key in obj) {
                if (key.startsWith('$') || key.includes('.')) {
                    delete obj[key];
                } else {
                    sanitize(obj[key]);
                }
            }
        }
    };
    if (req.body) sanitize(req.body);
    if (req.params) sanitize(req.params);
    // Be careful with req.query as it might be a getter
    if (req.query) {
        try {
            const cleanQuery = JSON.parse(JSON.stringify(req.query));
            sanitize(cleanQuery);
            // We don't overwrite req.query if it's a getter, but we can merge changes if possible
            // Most NoSQL injections happen in body, so sanitizing body is high priority.
            // For query, we can try to re-assign if it's writable
            req.query = cleanQuery;
        } catch (e) {
            // If it fails (e.g. read-only getter), we skip sanitizing query directly
            // and rely on other layers or stick to body sanitization.
        }
    }
    next();
};


// 6. XSS Sanitization Middleware
const xssSanitizer = (req, res, next) => {
    if (req.body) {
        for (let key in req.body) {
            if (typeof req.body[key] === 'string') {
                req.body[key] = DOMPurify.sanitize(req.body[key]);
            }
        }
    }
    next();
};

module.exports = {
    securityHeaders,
    apiLimiter,
    authLimiter,
    corsOptions,
    nosqlInjection,
    xssSanitizer
};
