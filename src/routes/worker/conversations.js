const express = require('express')
const router = express.Router()
const controller = require('../../controllers/worker/conversations-controller.js')

router.get('/', controller.findAll)
router.get('/:id', controller.findOne)
router.delete('/:id', controller.delete)

module.exports = router