import express from 'express'
import { authMiddleware } from '../middleware/auth-middleware.js'
import helloController from '../hello/hello-controller.js'

const apiRouter = new express.Router()
apiRouter.use(authMiddleware)

apiRouter.get('/api/hello', helloController.hello)

export { apiRouter }