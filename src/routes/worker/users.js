const express = requiere('express')
const router = express.Router()
const controller = requiere('../../controllers/worker/user-controller.js')

router.get('/:id', controller.findOne)

module.exports = router