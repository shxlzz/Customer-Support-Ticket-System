const Ticket = require('../models/Ticket');

const getSummary = async (req, res, next) => {
  try {
    const summary = await Ticket.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const result = {
      Open: 0,
      'In Progress': 0,
      Closed: 0,
    };

    summary.forEach(item => {
      result[item._id] = item.count;
    });

    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getByPriority = async (req, res, next) => {
  try {
    const byPriority = await Ticket.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
        },
      },
    ]);

    const result = {
      Low: 0,
      Medium: 0,
      High: 0,
    };

    byPriority.forEach(item => {
      result[item._id] = item.count;
    });

    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getMetrics = async (req, res, next) => {
  try {
    const total = await Ticket.countDocuments();
    const avgResolutionTime = await Ticket.aggregate([
      {
        $match: { status: 'Closed' },
      },
      {
        $project: {
          resolutionTime: {
            $subtract: ['$updatedAt', '$createdAt'],
          },
        },
      },
      {
        $group: {
          _id: null,
          avgTime: { $avg: '$resolutionTime' },
        },
      },
    ]);

    res.json({
      totalTickets: total,
      avgResolutionTimeMs: avgResolutionTime[0]?.avgTime || 0,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary, getByPriority, getMetrics };
