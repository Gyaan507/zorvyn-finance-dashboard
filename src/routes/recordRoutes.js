const express = require('express');
const { createRecord, getRecords, updateRecord, deleteRecord } = require('../controllers/recordController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

const router = express.Router();

// Apply 'protect' to ALL routes below this line
router.use(protect); 

// Route: /api/records
router.route('/')
    .get(authorize('analyst', 'admin'), getRecords) // Analysts & Admins can read
    .post(authorize('admin'), createRecord);        // ONLY Admins can create

// Route: /api/records/:id
router.route('/:id')
    .put(authorize('admin'), updateRecord)          // ONLY Admins can update
    .delete(authorize('admin'), deleteRecord);      // ONLY Admins can delete

module.exports = router;