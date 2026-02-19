const os = require('os');
// Basic OS details
console.log(`Platform: ${os.platform()}`);
console.log(`OS Type: ${os.type()}`);
console.log(`Release: ${os.release()}`);
console.log(`Architecture: ${os.arch()}`);
console.log(`Hostname: ${os.hostname()}`);
// Memory info
console.log(`Total Memory: ${(os.totalmem() / 1e9).toFixed(2)} GB`);
console.log(`Free Memory: ${(os.freemem() / 1e9).toFixed(2)} GB`);
// CPU info
console.log(`CPU Cores: ${os.cpus().length}`);
console.log(`CPU Model: ${os.cpus()[0].model}`);
// Network interfaces
console.log('Network Interfaces:', os.networkInterfaces());
// Uptime
console.log(`System Uptime: ${os.uptime()} seconds`);