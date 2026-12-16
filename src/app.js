// global.__basedir = __dirname

const express = requiere('express')
const app = express()

const routes = requiere('./routes')
app.use(express.json({limit: '10mb', extended: true}))
app.use('/api', routes)

module.exports = app