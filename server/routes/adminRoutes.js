const express = require('express');
const router = express.Router();
const { getAdminStats, getAdminUsers, getAdminAnalytics } = require('../controllers/adminController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

router.use(protect, requireAdmin);

router.get('/stats', getAdminStats);
router.get('/users', getAdminUsers);
router.get('/analytics', getAdminAnalytics);

module.exports = router;
