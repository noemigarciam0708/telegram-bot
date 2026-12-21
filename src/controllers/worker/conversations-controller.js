exports.findOne = async (req, res, next) => {
    try {
        console.log(req.params.id)
        console.log(req.params.categoria)
        console.log(req.params.subcategoria)


        const result = { name: "Noemi" }

        res.status(200).send(result)
    } catch (err) {
        next(err)
    }
}

exports.delete = async (req, res, next) => {
    try {
        console.log(req.params.id)

        const result = { name: "Noemi" }

        res.status(200).send(result)
    } catch (err) {
        next(err)
    }
}

exports.findAll = async (req, res, next) => {
    try {
        console.log("despues del middleware")

        const result = { name: "Carlos" }

        res.status(200).send(result)
    } catch (err) {
        next(err)
    }
}