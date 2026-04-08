const mockDataService = require('../services/mockData.service');

exports.getSummary = (req, res) => {
  try {
    const summary = mockDataService.getSystemSummary();
    
    res.status(200).json({
      success: true,
      data: summary
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch summary",
      error: error.message
    });
  }
};