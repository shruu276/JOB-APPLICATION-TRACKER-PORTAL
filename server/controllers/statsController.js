const JobApplication = require('../models/JobApplication');

// @desc    Get dashboard metrics & analytics
// @route   GET /api/stats/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch all jobs for the user
    const jobs = await JobApplication.find({ userId });

    const totalApplications = jobs.length;

    // Funnel stats
    const funnel = {
      SAVED: 0,
      APPLIED: 0,
      OA: 0,
      SCREEN: 0,
      TECH: 0,
      HM: 0,
      OFFER: 0,
      REJECTED: 0,
      ACCEPTED: 0
    };

    jobs.forEach(job => {
      if (funnel[job.stage] !== undefined) {
        funnel[job.stage]++;
      }
    });

    // Calculate response rate (moved beyond SAVED and APPLIED stages)
    const responsesCount = jobs.filter(job => 
      !['SAVED', 'APPLIED'].includes(job.stage)
    ).length;

    const responseRate = totalApplications > 0 
      ? Math.round((responsesCount / totalApplications) * 100) 
      : 0;

    // Calculate Offer conversion rate
    const offersCount = funnel.OFFER + funnel.ACCEPTED;
    const conversionRate = totalApplications > 0
      ? Math.round((offersCount / totalApplications) * 100)
      : 0;

    // Weekly application velocity (last 8 weeks)
    const eightWeeksAgo = new Date();
    eightWeeksAgo.setDate(eightWeeksAgo.getDate() - 56);

    const weeklyStats = await JobApplication.aggregate([
      {
        $match: {
          userId: userId,
          createdAt: { $gte: eightWeeksAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            week: { $week: "$createdAt" }
          },
          count: { $sum: 1 },
          startDate: { $min: "$createdAt" }
        }
      },
      {
        $sort: { "_id.year": 1, "_id.week": 1 }
      }
    ]);

    const velocity = weeklyStats.map(stat => {
      const date = new Date(stat.startDate);
      // Format start date of the week (e.g. "May 24")
      const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return {
        week: `Wk ${stat._id.week} (${formattedDate})`,
        count: stat.count
      };
    });

    res.json({
      totalApplications,
      responseRate,
      conversionRate,
      funnel,
      velocity
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats
};
