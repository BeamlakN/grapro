const express = require("express");
const router = express.Router();
const {
  getOverviewCards,
  getGrowthData,
  getRecentContents,
} = require("../Controllers/contentMgrOverviewController");

//  Stat Cards
router.get("/cards", getOverviewCards);

// Growth chart
router.get("/growth", getGrowthData);

// Recent uploads
router.get("/recent", getRecentContents);

module.exports = router;
