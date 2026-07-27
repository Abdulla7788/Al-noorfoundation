const mongoose = require('mongoose');

const GallerySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [50, 'Title cannot be more than 50 characters']
    },
    imageUrl: {
        type: String,
        required: [true, 'Please add an image URL']
    },
    publicId: {
        type: String,
        required: [true, 'Please add a public ID']
    },
    category: {
        type: String,
        enum: ['Education', 'Health', 'Community', 'Events'],
        default: 'Community'
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Gallery', GallerySchema);
