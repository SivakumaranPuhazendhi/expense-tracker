/**
 * Visitor Activity Logging Routes
 * 
 * Express router mapping HTTP endpoints for Visitor Activity Logging:
 * - POST /api/visitor -> Logs new visitor request information (browser, OS, device, IP)
 * - GET /api/visitor/report -> Retrieves total visitor count and 10 latest visitor records
 */

const express = require('express');
const router = express.Router();
const { logVisitor, getVisitorReport } = require('../controllers/visitorController');

// POST /api/visitor - Endpoint to log visitor activity
router.post('/', logVisitor);

// GET /api/visitor/report - Endpoint to retrieve visitor analytics report
router.get('/report', getVisitorReport);

module.exports = router;
