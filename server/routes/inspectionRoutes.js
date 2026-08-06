const express = require('express');
const router = express.Router();
const {
  createInspection,
  getInspections,
  getInspectionById,
  deleteInspection,
} = require('../controllers/inspectionController');
const { protect } = require('../middleware/authMiddleware');
const { uploadSingleImage } = require('../middleware/uploadMiddleware');

router.use(protect);

router.post('/', uploadSingleImage('image'), createInspection);
router.get('/', getInspections);
router.get('/:id', getInspectionById);
router.delete('/:id', deleteInspection);

module.exports = router;
