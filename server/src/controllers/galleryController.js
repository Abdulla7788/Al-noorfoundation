const Gallery = require('../models/Gallery');
const { cloudinary } = require('../config/cloudinary');

// @desc    Get all gallery images
// @route   GET /api/v1/gallery
// @access  Public
exports.getImages = async (req, res, next) => {
    try {
        const images = await Gallery.find().sort('-createdAt');
        res.status(200).json({ success: true, count: images.length, data: images });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Upload image to gallery
// @route   POST /api/v1/gallery
// @access  Private/Admin
exports.uploadImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a file' });
        }

        const { title, category } = req.body;

        const image = await Gallery.create({
            title,
            category,
            imageUrl: req.file.path,
            publicId: req.file.filename,
            user: req.user.id
        });

        res.status(201).json({ success: true, data: image });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Delete image from gallery
// @route   DELETE /api/v1/gallery/:id
// @access  Private/Admin
exports.deleteImage = async (req, res, next) => {
    try {
        const image = await Gallery.findById(req.params.id);

        if (!image) {
            return res.status(404).json({ success: false, message: 'Image not found' });
        }

        // Delete from cloudinary
        await cloudinary.uploader.destroy(image.publicId);

        // Delete from DB
        await image.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
