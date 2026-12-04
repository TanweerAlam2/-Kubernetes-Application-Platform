import app from './app.js';import env from './config/environment.js';import {pool} from './config/database.js';import {logger} from './utils/logger.js';
const server=app.listen(env.port,'0.0.0.0',()=>logger.info(`API listening on port ${env.port}`));
async function shutdown(signal){logger.info(`Received ${signal}; shutting down`);server.close(async()=>{await pool.end();process.exit(0)});setTimeout(()=>process.exit(1),10000).unref()}
process.on('SIGTERM',()=>shutdown('SIGTERM'));process.on('SIGINT',()=>shutdown('SIGINT'));
