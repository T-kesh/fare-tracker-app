const express = require('express');
const router = express.Router();
const fareController = require('../controllers/fareController');
const { authenticate } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');
const { createFareEntrySchema, updateFareEntrySchema } = require('../utils/validation');
const { modifyLimiter, readLimiter } = require('../middleware/rateLimiter');

/**
 * Fare Entry Routes
 * Base path: /api/fares
 * All routes are protected (require authentication)
 */

/**
 * @route   POST /api/fares
 * @desc    Create a new fare entry
 * @access  Private
 */
router.post(
  '/',
  authenticate,
  modifyLimiter,
  validateRequest(createFareEntrySchema),
  fareController.createFareEntry
);

/**
 * @route   GET /api/fares
 * @desc    Get all fare entries with filtering
 * @access  Private
 */
router.get('/', authenticate, readLimiter, fareController.getFareEntries);

/**
 * @route   GET /api/fares/summary/weekly
 * @desc    Get weekly summary
 * @access  Private
 */
router.get('/summary/weekly', authenticate, fareController.getWeeklySummary);

/**
 * @route   GET /api/fares/summary/monthly
 * @desc    Get monthly summary
 * @access  Private
 */
router.get('/summary/monthly', authenticate, fareController.getMonthlySummary);

/**
 * @route   GET /api/fares/export/csv
 * @desc    Export fare entries to CSV
 * @access  Private
 */
router.get('/export/csv', authenticate, fareController.exportToCSV);

/**
 * @route   GET /api/fares/:id
 * @desc    Get a single fare entry
 * @access  Private
 */
router.get('/:id', authenticate, fareController.getFareEntry);

/**
 * @route   PUT /api/fares/:id
 * @desc    Update a fare entry
 * @access  Private
 */
router.put(
  '/:id',
  authenticate,
  modifyLimiter,
  validateRequest(updateFareEntrySchema),
  fareController.updateFareEntry
);

/**
 * @route   DELETE /api/fares/:id
 * @desc    Delete a fare entry
 * @access  Private
 */
router.delete('/:id', authenticate, modifyLimiter, fareController.deleteFareEntry);

module.exports = router;
