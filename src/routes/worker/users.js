const express = require('express')
const router = express.Router()
const controller = require('../../controllers/worker/user-controller.js')

router.get('/:id', controller.findOne)
router.post('/', controller.create)
router.get('/', controller.findAll)


module.exports = router
