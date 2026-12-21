const express = require('express')
const router = express.Router()

router.use('/worker/conversations', require('./worker/conversations'))

module.exports = router
