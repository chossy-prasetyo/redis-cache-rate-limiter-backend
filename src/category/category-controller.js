import categoryService from "./category-service.js"

const findAll = async (req, res, next) => {
  try {
    const result = await categoryService.findAll()
    res.status(200).json({ data: result })
  }
  catch (error) {
    next(error)
  }
}

export default { findAll }