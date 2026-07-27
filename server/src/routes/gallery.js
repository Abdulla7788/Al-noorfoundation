const express = require('express');
const { getImages, uploadImage, deleteImage } = require('../controllers/galleryController');
const { upload } = require('../config/cloudinary');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getImages);

router.post('/', protect, authorize('admin'), upload.single('image'), uploadImage);

router.delete('/:id', protect, authorize('admin'), deleteImage);

module.exports = router;
