const express = require('express');
const multer = require('multer');

const SpotsController = require('../controllers/Spots.controller');
const BookingController = require('../controllers/Booking.controller');
const router = express.Router();

const uploadConfig = require('../config/upload');
const upload = multer(uploadConfig);

// Rotas para Spots
router.post('/', upload.single('thumbnail'), SpotsController.store);
router.get('/', SpotsController.index);

// Rota para Bookings (Reservas)
router.post('/:spot_id/bookings', BookingController.store);

module.exports = router;