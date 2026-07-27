import validator from 'validator';

/**
 * Clean and validate user inputs
 */
export const validateDonorInfo = (data) => {
    const errors = {};

    // Name validation
    if (!data.name || validator.isEmpty(data.name)) {
        errors.name = "Name is required";
    } else if (!validator.isLength(data.name, { min: 2, max: 50 })) {
        errors.name = "Name must be between 2 and 50 characters";
    }

    // Email validation
    if (!data.email || !validator.isEmail(data.email)) {
        errors.email = "Please provide a valid email address";
    }

    // Phone validation
    if (!data.phone || !validator.isMobilePhone(data.phone, 'any')) {
        errors.phone = "Please provide a valid phone number";
    }

    // Amount validation
    if (!data.amount || isNaN(data.amount) || parseFloat(data.amount) <= 0) {
        errors.amount = "Invalid donation amount";
    }

    return {
        errors,
        isValid: Object.keys(errors).length === 0
    };
};

/**
 * Escape HTML to prevent XSS (though React does this, manual check is a good secondary defense)
 */
export const sanitizeData = (data) => {
    const sanitized = {};
    for (let key in data) {
        if (typeof data[key] === 'string') {
            sanitized[key] = validator.escape(data[key].trim());
        } else {
            sanitized[key] = data[key];
        }
    }
    return sanitized;
};
