const express = require('express');
const router = express.Router();
const { getResources, uploadResource } = require('../controllers/resourceController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', getResources);
// Allow optional file upload or text notes
router.post('/', protect, upload.single('file'), uploadResource);

module.exports = router;
