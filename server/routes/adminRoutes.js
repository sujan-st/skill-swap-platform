const express = require('express');
const router = express.Router();
const { getDashboardStats, getUsers, toggleVerifyUser, getCategories, createCategory, getReports, resolveReport } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.use(protect, adminOnly);

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/verify', toggleVerifyUser);
router.get('/categories', getCategories);
router.post('/categories', createCategory);
router.get('/reports', getReports);
router.put('/reports/:id/resolve', resolveReport);

module.exports = router;
