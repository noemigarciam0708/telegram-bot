exports.findOne = async (req, res, next) => {
  try {
    console.log(req.params.category)
    console.log(req.params.productName)

    const result = { name: "hola" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}

exports.create = async (req, res, next) => {
  try {
    console.log(req.body.name)

    const result = { name: "hola" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}

exports.findAll = async (req, res, next) => {
  try {
    console.log("despues del middleware")

    const result = { name: "hola" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}