import express from 'express'
import categoryController from '../category/category-controller.js'

const publicRouter = new express.Router()

publicRouter.get('/api/categories', categoryController.findAll)

export { publicRouter }