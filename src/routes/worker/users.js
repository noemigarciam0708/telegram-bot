const express = require('express')
const router = express.Router()
const controller = require('../../controllers/worker/conversations-controller.js')

router.get('/:id/:categoria/:subcategoria', controller.findOne)
router.post('/', controller.create)
router.get('/', controller.findAll)


module.exports = router
