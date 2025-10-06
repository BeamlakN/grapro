const {
    countTotalUsers,
    countTotalContents,
    countNewUsersThisMonth,
    countNewUsersLastMonth,
    countNewUploadsThisMonth,
    countNewUploadsLastMonth,
    getUserGrowthByMonth,
    getRecentlyUploadedContents,
  } = require("../Models/overviewModel.js");
  
  function calculateChange(current, previous) {
    if (previous === 0) {
      return 0; // Return 0% change if there is no data for the previous month
    }
    return Math.round(((current - previous) / previous) * 100 * 100) / 100;
  }
  
  function getChangeText(change) {
    if (change > 0) {
      return "Increased this month";
    } else if (change < 0) {
      return "Decreased this month";
    } else {
      return "No change this month";
    }
  }
  
  const getOverviewSummary = async (req, res) => {
    try {
      const [totalUsersResult] = await countTotalUsers();
      const totalUsers = totalUsersResult[0].total;
  
      const [totalContentsResult] = await countTotalContents();
      const totalContents = totalContentsResult[0].total;
  
      const [newUsersThisMonthResult] = await countNewUsersThisMonth();
      const newUsersThisMonth = newUsersThisMonthResult[0].total;
  
      const [newUsersLastMonthResult] = await countNewUsersLastMonth();
      const newUsersLastMonth = newUsersLastMonthResult[0].total;
  
      const [newUploadsThisMonthResult] = await countNewUploadsThisMonth();
      const newUploadsThisMonth = newUploadsThisMonthResult[0].total;
  
      const [newUploadsLastMonthResult] = await countNewUploadsLastMonth();
      const newUploadsLastMonth = newUploadsLastMonthResult[0].total;
  
      const [userGrowthResult] = await getUserGrowthByMonth();
  
      const userChange = calculateChange(newUsersThisMonth, newUsersLastMonth);
      const uploadChange = calculateChange(newUploadsThisMonth, newUploadsLastMonth);
  
      const response = {
        "total-users": totalUsers,
        "total-content": totalContents,
        "new-users": newUsersThisMonth,
        "new-uploads": newUploadsThisMonth,
        "total-usersChange": userChange,
        "total-usersChangeText": getChangeText(userChange),
        "total-contentChange": uploadChange,
        "total-contentChangeText": getChangeText(uploadChange),
        "new-usersChange": userChange,
        "new-usersChangeText": getChangeText(userChange),
        "new-uploadsChange": uploadChange,
        "new-uploadsChangeText": getChangeText(uploadChange),
        userGrowth: userGrowthResult.map((row) => ({
          name: row.month,
          users: row.users,
        })),
      };
  
      res.json(response);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to fetch overview summary" });
    }
  };
  const getRecentUploads = async (req, res) => {
    try {
      const recentContents = await getRecentlyUploadedContents(); // FIXED
      res.status(200).json(recentContents);
    } catch (error) {
      console.error("Error fetching recent contents:", error);
      res.status(500).json({ message: "Failed to fetch recent uploads" });
    }
  };
  
  module.exports = {
    getOverviewSummary,
  
    getRecentUploads,
  };