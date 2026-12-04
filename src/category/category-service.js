import { prismaClient } from "../app/database.js"
import { redisClient } from "../app/redis.js"

const findAll = async () =>
{
  // use cache or query the data
  try {
    const cacheCategories = await redisClient.get('categories')
    if (cacheCategories) return JSON.parse(cacheCategories)
  }
  catch (error) {
    console.error('Redis get failed', error.message)
  }

  const parents = await prismaClient.category.findMany({
    where: {
      parent_id: null
    },
    select: {
      id: true,
      name: true,
      children: {
        select: {
          id: true,
          name: true
        }
      }
    }
  })

  // store data to cache
  try {
    await redisClient.setex('categories', 60*60, JSON.stringify(parents))
  }
  catch (error) {
    console.error('Redis setex failed :', error.message)
  }

  return parents
}

export default { findAll }