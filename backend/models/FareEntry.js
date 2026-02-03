const mongoose = require('mongoose');

/**
 * Fare Entry Schema
 * Defines the structure of fare/price data in MongoDB
 * 
 * Fields:
 * - user: Reference to the user who created this entry
 * - price: Amount paid for transport
 * - transportType: Type of transport used (bus, taxi, bike, etc.)
 * - distance: Distance traveled (optional)
 * - startPoint: Starting location
 * - endPoint: Destination location
 * - trafficLevel: Traffic conditions (low, medium, high)
 * - date: When the journey was made
 * - notes: Optional additional information
 * - timestamps: Automatically adds createdAt and updatedAt
 */

const fareEntrySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true, // Index for faster queries
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    transportType: {
      type: String,
      required: [true, 'Transport type is required'],
      enum: {
        values: ['bus', 'taxi', 'bike', 'motorcycle', 'train', 'car', 'boat', 'other'],
        message: '{VALUE} is not a valid transport type',
      },
      lowercase: true,
    },
    distance: {
      type: Number,
      min: [0, 'Distance cannot be negative'],
      default: null,
    },
    startPoint: {
      type: String,
      required: [true, 'Start point is required'],
      trim: true,
      maxlength: [100, 'Start point cannot exceed 100 characters'],
    },
    endPoint: {
      type: String,
      required: [true, 'End point is required'],
      trim: true,
      maxlength: [100, 'End point cannot exceed 100 characters'],
    },
    trafficLevel: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: '{VALUE} is not a valid traffic level',
      },
      lowercase: true,
      default: 'medium',
    },
    date: {
      type: Date,
      default: Date.now,
      required: [true, 'Date is required'],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt
  }
);

/**
 * Index for efficient querying by user and date
 * This makes queries like "get all fares for user X in date range Y" much faster
 */
fareEntrySchema.index({ user: 1, date: -1 });

/**
 * Virtual field to format price with currency
 * This is not stored in DB but calculated when accessed
 */
fareEntrySchema.virtual('formattedPrice').get(function () {
  return `₦${this.price.toFixed(2)}`; // Nigerian Naira format
});

/**
 * Method to get a summary of this fare entry
 * @returns {object} - Simplified fare entry data
 */
fareEntrySchema.methods.getSummary = function () {
  return {
    id: this._id,
    price: this.price,
    transportType: this.transportType,
    route: `${this.startPoint} → ${this.endPoint}`,
    date: this.date,
  };
};

/**
 * Static method to get total spending for a user in a date range
 * @param {string} userId - The user's ID
 * @param {Date} startDate - Start of date range
 * @param {Date} endDate - End of date range
 * @returns {number} - Total amount spent
 */
fareEntrySchema.statics.getTotalSpending = async function (userId, startDate, endDate) {
  const result = await this.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        date: { $gte: startDate, $lte: endDate },
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: '$price' },
      },
    },
  ]);

  return result.length > 0 ? result[0].total : 0;
};

/**
 * Static method to get spending by transport type
 * @param {string} userId - The user's ID
 * @param {Date} startDate - Start of date range
 * @param {Date} endDate - End of date range
 * @returns {Array} - Array of {transportType, total, count}
 */
fareEntrySchema.statics.getSpendingByType = async function (userId, startDate, endDate) {
  return await this.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        date: { $gte: startDate, $lte: endDate },
      },
    },
    {
      $group: {
        _id: '$transportType',
        total: { $sum: '$price' },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        transportType: '$_id',
        total: 1,
        count: 1,
      },
    },
    {
      $sort: { total: -1 },
    },
  ]);
};

const FareEntry = mongoose.model('FareEntry', fareEntrySchema);

module.exports = FareEntry;
