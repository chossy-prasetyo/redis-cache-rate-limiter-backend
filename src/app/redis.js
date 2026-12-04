import Redis from "ioredis";

export const redisClient = new Redis({
  host: '127.0.0.1',
  port: 6379,
  db: 0,
  maxRetriesPerRequest: 1
})

redisClient.on('error', (err) => {
  console.error('Redis error :', err.message)
})