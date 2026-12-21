const express = require('express')
const router = express.Router()
const controller = require('../../controllers/worker/messages-controller.js')


router.post('/:id', controller.create)

module.exports = router