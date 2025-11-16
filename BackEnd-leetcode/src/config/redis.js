const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: 'redis-12499.crce182.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 12499
    }
});

module.exports = redisClient;