/**
 * @file log.js
 * @module log
 */
import CreateLogger from './create-logger';

const log = CreateLogger('VIDEOJS');
const createLogger = log.createLogger;

export default log;
export { createLogger };
