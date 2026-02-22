const fs = require('fs');
const os = require('os');
const EventEmitter = require('events');

class Logger extends EventEmitter {
    log(message) {
        // Emitting the event so listeners can react
        this.emit('message', { message });
    }
}

const logger = new Logger(); // Instance is lowercase
const logFile = './eventlog.txt';

// Fixed the naming to camelCase and the internal syntax
const logToFile = (event) => {
    const logMessage = `${new Date().toISOString()} - ${event.message}\n`;
    fs.appendFileSync(logFile, logMessage);
};

// Ensure the listener matches the function name
logger.on('message', logToFile);

// Interval to monitor system memory
setInterval(() => {
    const freeMemPercent = (os.freemem() / os.totalmem()) * 100;
    const usagePercent = 100 - freeMemPercent; 
    logger.log(`Memory Usage: ${usagePercent.toFixed(2)}%`);
}, 3000);

// Initial triggers
logger.log('Application started');
logger.log('Application event occurred');