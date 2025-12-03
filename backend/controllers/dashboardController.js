// backend/controllers/dashboardController.js
const Copy = require("../models/Copy");

exports.getDashboardData = async (req, res) => {
  try {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    // All copies in the last 7 days
    const recentCopies = await Copy.find({ createdAt: { $gte: oneWeekAgo } })
      .select("product_name framework format createdAt version projectId")
      .sort({ createdAt: -1 })
      .lean();

    // Count totals
    const totalCopies = recentCopies.length;
    const frameworksUsed = new Set(recentCopies.map(c => c.framework)).size;

    // Prepare recent history data
    const recentHistory = recentCopies.slice(0, 5).map(copy => ({
      id: copy._id,
      name: copy.product_name || "Untitled Copy",
      framework: copy.framework,
      format: copy.format,
      createdAt: copy.createdAt,
      version: copy.version,
    }));

    // Prepare recent activity (just project name + date)
    const recentActivities = recentCopies.slice(0, 5).map(copy => ({
      text: `Generated copy "${copy.product_name}"`,
      date: copy.createdAt,
    }));

    res.json({
      totalCopies,
      frameworksUsed,
      recentHistory,
      recentActivities,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Failed to fetch dashboard data" });
  }
};
