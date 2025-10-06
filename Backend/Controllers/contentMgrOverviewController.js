const {
  countTotalContents,
  countNewUploadsThisMonth,
  countNewUploadsLastMonth,
  getTotalDownloads,
  getTotalViews,
  getContentGrowthByMonth,
  getRecentlyUploadedContents,
} = require("../Models/contentMgrOverviewModel");

function calculateChange(current, previous) {
  if (previous === 0) return 0;
  return Math.round(((current - previous) / previous) * 100 * 100) / 100;
}

const getChangeText = (change) => {
  if (change === 0) return "No change last month";
  return change > 0 ? `Increased by ${change}` : `Decreased by ${Math.abs(change)}`;
};

// 🟦 Stat Cards Endpoint
const getOverviewCards = async (req, res) => {
  try {
    const [totalContentsResult] = await countTotalContents();
    const totalContent = totalContentsResult[0]?.total || 0;

    const [newUploadsThisMonthResult] = await countNewUploadsThisMonth();
    const newUploads = newUploadsThisMonthResult[0]?.total || 0;

    const [newUploadsLastMonthResult] = await countNewUploadsLastMonth();
    const newUploadsLastMonth = newUploadsLastMonthResult[0]?.total || 0;

    const [downloadsResult] = await getTotalDownloads();
    const totalDownloads = Number(downloadsResult[0]?.total || 0);

    const [viewsResult] = await getTotalViews();
    const totalViews = Number(viewsResult[0]?.total || 0);

    const newUploadsChange = calculateChange(newUploads, newUploadsLastMonth);

    res.json({
      totalContent,
      totalContentChange: 0,
      totalContentChangeText: getChangeText(0),

      newUploads,
      newUploadsChange,
      newUploadsChangeText: getChangeText(newUploadsChange),

      totalDownloads,
      totalDownloadsChange: 0,
      totalDownloadsChangeText: getChangeText(0),

      totalViews,
      totalViewsChange: 0,
      totalViewsChangeText: getChangeText(0),
    });
  } catch (err) {
    console.error("Card Data Error:", err);
    res.status(500).json({ message: "Failed to fetch overview cards" });
  }
};

// 🟩 Content Growth Endpoint
const getGrowthData = async (req, res) => {
  try {
    const [rows] = await getContentGrowthByMonth();
    const data = rows.map((row) => ({
      name: row.month,
      uploads: row.uploads,
    }));
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch content growth data" });
  }
};

// Recent Uploads Endpoint
const getRecentContents = async (req, res) => {
  try {
    const data = await getRecentlyUploadedContents();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch recent contents" });
  }
};

module.exports = {
  getOverviewCards,
  getGrowthData,
  getRecentContents,
};
