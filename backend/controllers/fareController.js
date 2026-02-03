const FareEntry = require('../models/FareEntry');
const { asyncHandler } = require('../middleware/error');

/**
 * Fare Entry Controller
 * Handles all operations related to transport fare entries
 */

/**
 * @route   POST /api/fares
 * @desc    Create a new fare entry
 * @access  Private
 */
const createFareEntry = asyncHandler(async (req, res) => {
  const { price, transportType, distance, startPoint, endPoint, trafficLevel, date, notes } = req.body;

  const fareEntry = await FareEntry.create({
    user: req.user._id,
    price,
    transportType,
    distance,
    startPoint,
    endPoint,
    trafficLevel,
    date: date || new Date(),
    notes,
  });

  res.status(201).json({
    success: true,
    message: 'Fare entry created successfully',
    data: { fareEntry },
  });
});

/**
 * @route   GET /api/fares
 * @desc    Get all fare entries for logged-in user with filtering and pagination
 * @access  Private
 * @query   startDate, endDate, transportType, page, limit, sort
 */
const getFareEntries = asyncHandler(async (req, res) => {
  const { startDate, endDate, transportType, page = 1, limit = 20, sort = '-date' } = req.query;

  // Build query filter
  const filter = { user: req.user._id };

  // Date range filter
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  // Transport type filter
  if (transportType) {
    filter.transportType = transportType.toLowerCase();
  }

  // Calculate pagination
  const skip = (parseInt(page) - 1) * parseInt(limit);

  // Execute query
  const fareEntries = await FareEntry.find(filter)
    .sort(sort)
    .limit(parseInt(limit))
    .skip(skip);

  // Get total count for pagination
  const total = await FareEntry.countDocuments(filter);

  res.json({
    success: true,
    data: {
      fareEntries,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    },
  });
});

/**
 * @route   GET /api/fares/:id
 * @desc    Get a single fare entry by ID
 * @access  Private
 */
const getFareEntry = asyncHandler(async (req, res) => {
  const fareEntry = await FareEntry.findOne({
    _id: req.params.id,
    user: req.user._id, // Ensure user owns this entry
  });

  if (!fareEntry) {
    res.status(404);
    throw new Error('Fare entry not found');
  }

  res.json({
    success: true,
    data: { fareEntry },
  });
});

/**
 * @route   PUT /api/fares/:id
 * @desc    Update a fare entry
 * @access  Private
 */
const updateFareEntry = asyncHandler(async (req, res) => {
  const fareEntry = await FareEntry.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!fareEntry) {
    res.status(404);
    throw new Error('Fare entry not found');
  }

  // Update fields that are provided in request body
  const { price, transportType, distance, startPoint, endPoint, trafficLevel, date, notes } = req.body;

  if (price !== undefined) fareEntry.price = price;
  if (transportType !== undefined) fareEntry.transportType = transportType;
  if (distance !== undefined) fareEntry.distance = distance;
  if (startPoint !== undefined) fareEntry.startPoint = startPoint;
  if (endPoint !== undefined) fareEntry.endPoint = endPoint;
  if (trafficLevel !== undefined) fareEntry.trafficLevel = trafficLevel;
  if (date !== undefined) fareEntry.date = date;
  if (notes !== undefined) fareEntry.notes = notes;

  await fareEntry.save();

  res.json({
    success: true,
    message: 'Fare entry updated successfully',
    data: { fareEntry },
  });
});

/**
 * @route   DELETE /api/fares/:id
 * @desc    Delete a fare entry
 * @access  Private
 */
const deleteFareEntry = asyncHandler(async (req, res) => {
  const fareEntry = await FareEntry.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!fareEntry) {
    res.status(404);
    throw new Error('Fare entry not found');
  }

  await fareEntry.deleteOne();

  res.json({
    success: true,
    message: 'Fare entry deleted successfully',
  });
});

/**
 * @route   GET /api/fares/summary/weekly
 * @desc    Get weekly summary of fare spending
 * @access  Private
 */
const getWeeklySummary = asyncHandler(async (req, res) => {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay()); // Start of week (Sunday)
  weekStart.setHours(0, 0, 0, 0);

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6); // End of week (Saturday)
  weekEnd.setHours(23, 59, 59, 999);

  // Get total spending for the week
  const total = await FareEntry.getTotalSpending(req.user._id, weekStart, weekEnd);

  // Get spending by transport type
  const byTransportType = await FareEntry.getSpendingByType(req.user._id, weekStart, weekEnd);

  // Get all entries for the week
  const entries = await FareEntry.find({
    user: req.user._id,
    date: { $gte: weekStart, $lte: weekEnd },
  }).sort('-date');

  res.json({
    success: true,
    data: {
      period: {
        start: weekStart,
        end: weekEnd,
        type: 'weekly',
      },
      summary: {
        total,
        count: entries.length,
        byTransportType,
      },
      entries,
    },
  });
});

/**
 * @route   GET /api/fares/summary/monthly
 * @desc    Get monthly summary of fare spending
 * @access  Private
 */
const getMonthlySummary = asyncHandler(async (req, res) => {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1); // First day of month
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999); // Last day of month

  // Get total spending for the month
  const total = await FareEntry.getTotalSpending(req.user._id, monthStart, monthEnd);

  // Get spending by transport type
  const byTransportType = await FareEntry.getSpendingByType(req.user._id, monthStart, monthEnd);

  // Get all entries for the month
  const entries = await FareEntry.find({
    user: req.user._id,
    date: { $gte: monthStart, $lte: monthEnd },
  }).sort('-date');

  res.json({
    success: true,
    data: {
      period: {
        start: monthStart,
        end: monthEnd,
        type: 'monthly',
      },
      summary: {
        total,
        count: entries.length,
        byTransportType,
      },
      entries,
    },
  });
});

/**
 * @route   GET /api/fares/export/csv
 * @desc    Export fare entries to CSV format
 * @access  Private
 */
const exportToCSV = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;

  // Build filter
  const filter = { user: req.user._id };
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  // Get all entries
  const entries = await FareEntry.find(filter).sort('-date');

  // Create CSV content
  const headers = 'Date,Transport Type,Price,Start Point,End Point,Distance,Traffic Level,Notes\n';
  const rows = entries
    .map((entry) => {
      const date = entry.date.toISOString().split('T')[0];
      const distance = entry.distance || '';
      const notes = entry.notes ? `"${entry.notes.replace(/"/g, '""')}"` : '';
      return `${date},${entry.transportType},${entry.price},${entry.startPoint},${entry.endPoint},${distance},${entry.trafficLevel},${notes}`;
    })
    .join('\n');

  const csv = headers + rows;

  // Set headers for file download
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=fare-entries.csv');

  res.send(csv);
});

module.exports = {
  createFareEntry,
  getFareEntries,
  getFareEntry,
  updateFareEntry,
  deleteFareEntry,
  getWeeklySummary,
  getMonthlySummary,
  exportToCSV,
};
