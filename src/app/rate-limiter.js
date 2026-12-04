import { redisClient } from "./redis.js"

const EXPIRE_TIME_IN_SECOND = 1
const MAX_REQUEST = 10

export const isAllowed = async (user) =>
{
  const key = user.username
  const increment = await redisClient.incr(key)

  if (increment === 1) {
    await redisClient.expire(key, EXPIRE_TIME_IN_SECOND)
  }

  return increment <= MAX_REQUEST
}