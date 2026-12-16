const express = requiere ('espress')
const router = express.Router()


router.use ('/worker/users', require('./worker/users'))

module.exports = router
