const express = require('express');
const multer = require('multer');

const SpotsController = require('../controllers/Spots.controller');
const BookingController = require('../controllers/Booking.controller'); // <-- 1. IMPORTE O BOOKING CONTROLLER
const router = express.Router();

const uploadConfig = require('../config/upload');
const upload = multer(uploadConfig);

// Rotas para Spots
router.post('/', upload.single('thumbnail'), SpotsController.store);
router.get('/', SpotsController.index);

// Rota para Bookings (Reservas)
// Quando o app chamar POST /spots/ID_DO_SPOT/bookings, esta rota será acionada
router.post('/:spot_id/bookings', BookingController.store); // <-- 2. ADICIONE ESTA NOVA ROTA

module.exports = router;