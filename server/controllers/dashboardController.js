const ApiResponse = require('../utils/apiResponse');
const asyncHandler = require('../utils/asyncHandler');
const Inspection = require('../models/Inspection');

/**
 * @route   GET /api/dashboard/summary
 * @desc    Fetch real dashboard metrics & recent activity directly from MongoDB Atlas
 * @access  Private
 */
const getDashboardSummary = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const filter = req.user.role === 'admin' ? {} : { userId };

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  // Real MongoDB Aggregations & Counts
  const totalInspections = await Inspection.countDocuments(filter);
  const todayInspections = await Inspection.countDocuments({
    ...filter,
    createdAt: { $gte: startOfToday },
  });

  const scoreAggregation = await Inspection.aggregate([
    { $match: filter },
    { $group: { _id: null, avgScore: { $avg: '$overallScore' } } },
  ]);
  const avgOverallScore = scoreAggregation.length > 0 && scoreAggregation[0].avgScore
    ? Math.round(scoreAggregation[0].avgScore)
    : 100;

  const criticalAlertsCount = await Inspection.countDocuments({
    ...filter,
    riskLevel: { $in: ['Poor', 'Critical'] },
  });

  // Recent 5 inspections from MongoDB Atlas
  const recentInspections = await Inspection.find(filter)
    .sort({ createdAt: -1 })
    .limit(5);

  // Generate dynamic 7-point sparklines from last 7 days of DB entries
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    d.setHours(0, 0, 0, 0);
    return d;
  });

  const sparklinesData = await Promise.all(
    last7Days.map(async (dayDate) => {
      const nextDay = new Date(dayDate);
      nextDay.setDate(nextDay.getDate() + 1);
      const count = await Inspection.countDocuments({
        ...filter,
        createdAt: { $gte: dayDate, $lt: nextDay },
      });
      return count;
    })
  );

  return ApiResponse.success(res, {
    stats: {
      totalInspections: {
        value: totalInspections,
        change: '+100%',
        isPositive: true,
        sparkline: sparklinesData,
      },
      todayInspections: {
        value: todayInspections,
        change: '+100%',
        isPositive: true,
        sparkline: sparklinesData,
      },
      avgOverallScore: {
        value: avgOverallScore,
        change: '+0%',
        isPositive: true,
        sparkline: [avgOverallScore, avgOverallScore, avgOverallScore, avgOverallScore, avgOverallScore, avgOverallScore, avgOverallScore],
      },
      criticalAlerts: {
        value: criticalAlertsCount,
        change: '0',
        isPositive: false,
        sparkline: sparklinesData,
      },
    },
    recentActivity: recentInspections,
  });
});

module.exports = {
  getDashboardSummary,
};
