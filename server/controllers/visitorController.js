/**
 * Visitor Controller
 * 
 * Contains handler functions for visitor activity logging and reporting:
 * - logVisitor: POST /api/visitor -> Parses User-Agent header, extracts client info, saves VisitorLog to DB.
 * - getVisitorReport: GET /api/visitor/report -> Retrieves total visitor count and top 10 latest visits.
 */

const UAParserLib = require('ua-parser-js');
const VisitorLog = require('../models/VisitorLog');

// Safely get UAParser constructor regardless of CJS export structure
const UAParser = typeof UAParserLib === 'function' ? UAParserLib : (UAParserLib.UAParser || UAParserLib);

/**
 * @desc    Log a new visitor activity
 * @route   POST /api/visitor
 * @access  Public
 */
const logVisitor = async (req, res) => {
  try {
    // 1. Read User-Agent header from incoming request
    const userAgent = req.headers['user-agent'] || req.get('User-Agent') || '';

    // 2. Parse User-Agent using ua-parser-js library
    const parser = new UAParser(userAgent);
    const result = parser.getResult();

    // Format Browser string (e.g., "Chrome 120.0.0.0" or "Unknown")
    let browser = 'Unknown';
    if (result.browser && result.browser.name) {
      browser = result.browser.version
        ? `${result.browser.name} ${result.browser.version}`
        : result.browser.name;
    }

    // Format Operating System string (e.g., "Windows 10", "macOS 14.0", "Android 13")
    let operatingSystem = 'Unknown';
    if (result.os && result.os.name) {
      operatingSystem = result.os.version
        ? `${result.os.name} ${result.os.version}`
        : result.os.name;
    }

    // Format Device type/model (defaults to "Desktop" if no mobile/tablet/vendor detected)
    let device = 'Desktop';
    if (result.device && result.device.type) {
      // Capitalize first letter of device type (e.g. mobile -> Mobile)
      device = result.device.type.charAt(0).toUpperCase() + result.device.type.slice(1);
    } else if (result.device && (result.device.vendor || result.device.model)) {
      device = [result.device.vendor, result.device.model].filter(Boolean).join(' ');
    }

    // 3. Extract IP address from request (supporting proxy headers like x-forwarded-for)
    const rawIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || req.ip || '';
    const ipAddress = typeof rawIp === 'string' && rawIp.length > 0
      ? rawIp.split(',')[0].trim()
      : 'Unknown';

    // 4. Create and save new VisitorLog document in MongoDB
    const visitorLog = new VisitorLog({
      timestamp: new Date(),
      browser,
      device,
      operatingSystem,
      ipAddress,
      userAgent
    });

    await visitorLog.save();

    // 5. Return success JSON response as specified in requirements
    return res.status(201).json({
      success: true,
      message: "Visitor logged successfully"
    });

  } catch (error) {
    console.error('Error logging visitor activity:', error);
    return res.status(500).json({
      success: false,
      message: "Server error while logging visitor activity",
      error: error.message
    });
  }
};

/**
 * @desc    Get visitor statistics and 10 latest visitor logs
 * @route   GET /api/visitor/report
 * @access  Public
 */
const getVisitorReport = async (req, res) => {
  try {
    // 1. Get total number of visitors logged in MongoDB
    const totalVisitors = await VisitorLog.countDocuments();

    // 2. Fetch last 10 visitor log entries, sorted newest first
    const latestDocs = await VisitorLog.find()
      .sort({ timestamp: -1 })
      .limit(10)
      .select('timestamp browser device operatingSystem ipAddress -_id')
      .lean();

    // 3. Format latestVisitors array as specified in assignment requirements
    const latestVisitors = latestDocs.map((doc) => ({
      timestamp: doc.timestamp,
      browser: doc.browser,
      device: doc.device,
      operatingSystem: doc.operatingSystem,
      ipAddress: doc.ipAddress
    }));

    // 4. Return report JSON
    return res.status(200).json({
      totalVisitors,
      latestVisitors
    });

  } catch (error) {
    console.error('Error fetching visitor report:', error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching visitor report",
      error: error.message
    });
  }
};

module.exports = {
  logVisitor,
  getVisitorReport
};
