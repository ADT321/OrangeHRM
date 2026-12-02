import { test } from '@playwright/test';
import winston from "winston";
import path from "path";
import moment from "moment-timezone";

// Resolve the path to the 'logging' folder (one level up from 'utils', then into 'logging')
const currentDir = __dirname;
const srcDir = path.resolve(currentDir, "..");
const loggingDir = path.resolve(srcDir, "logging");

// Attach the running test's title (and worker number) to every log entry
const addTestTitle = winston.format((info) => {
    try {
        const t = test.info();
        info.testTitle = `w${t.workerIndex} | ${t.title}`;
    } catch {
        info.testTitle = 'no-test';   // logged outside a test (e.g. config load)
    }
    return info;
});

// Custom format: timestamp + level + test title + message
const customFormat = winston.format.printf(({ level, message, timestamp, testTitle }) => {
    return `${timestamp} [${level.toUpperCase()}] [${testTitle}]: ${message}`;
});

// Set the desired timezone
const timeZone = "Asia/Karachi"; // For Pakistan

const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: winston.format.combine(
        winston.format.timestamp({ format: () => moment().tz(timeZone).format() }),
        addTestTitle(),   // ← added: must come before customFormat
        customFormat
    ),
    transports: [
        // Print all logs (debug and above) to the console
        new winston.transports.Console({ level: "debug" }),

        // Save all logs (info and above) to a general run log
        new winston.transports.File({
            filename: path.join(loggingDir, "test_run.log"),
            level: "info",
            maxFiles: 5,                  // Number of rotated log files to retain
            maxsize: 5 * 1024 * 1024,     // Rotate after 5MB
        }),

        // Save only errors to a dedicated error log
        new winston.transports.File({
            filename: path.join(loggingDir, "test_error.log"),
            level: "error",
            maxFiles: 5,
            maxsize: 5 * 1024 * 1024,
        }),
    ],
});

export default logger;