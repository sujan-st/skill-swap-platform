const express = require('express');
const router = express.Router();
const { generateCertificate, getUserCertificates } = require('../controllers/certificateController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/generate', protect, generateCertificate);
router.get('/', protect, getUserCertificates);

module.exports = router;
