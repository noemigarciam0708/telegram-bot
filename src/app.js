const express = require('express')
const app = express()
const errorHandler = require('./middlewares/error-handler')
const userAgent = require('./middlewares/user-agent')


const routes = require('./routes')

app.use(express.json({ limit: '10mb', extended: true }))
app.use(userAgent)
app.use('/api', routes)
app.use(errorHandler)

module.exports = app