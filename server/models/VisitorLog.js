/**
 * VisitorLog Model
 * 
 * This Mongoose schema and model represent a single visitor activity log entry.
 * It stores metadata captured from incoming HTTP requests, such as parsed browser details,
 * device information, operating system, client IP address, raw User-Agent header,
 * and the timestamp of when the request occurred.
 */

const mongoose = require('mongoose');

// Define Schema for Visitor Activity Log
const visitorLogSchema = new mongoose.Schema(
  {
    // Timestamp when the visitor logged the request. Defaults to the current Date/Time.
    timestamp: {
      type: Date,
      default: Date.now,
      required: true
    },
    // Name and version of the browser detected from User-Agent (e.g., "Chrome 120.0.0.0")
    browser: {
      type: String,
      default: 'Unknown'
    },
    // Device category or model (e.g., "Desktop", "Mobile", "Tablet", or device model name)
    device: {
      type: String,
      default: 'Desktop'
    },
    // Name and version of the operating system (e.g., "Windows 10", "macOS 14.0")
    operatingSystem: {
      type: String,
      default: 'Unknown'
    },
    // Client IP address (captured from request headers or socket)
    ipAddress: {
      type: String,
      default: 'Unknown'
    },
    // Raw User-Agent header string sent by the client HTTP request
    userAgent: {
      type: String,
      default: ''
    }
  },
  {
    // Automatically include createdAt and updatedAt timestamps if needed
    timestamps: true
  }
);

// Create and export the VisitorLog Mongoose Model
module.exports = mongoose.model('VisitorLog', visitorLogSchema);
