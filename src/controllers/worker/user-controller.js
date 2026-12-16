exports.findOne = async (req, res, next) => {
    try{
        console.log(req.params.id)
        const result = {name: "Hola"}

        res.status(200).send(result)
    }catch(err) {
        next(err)
    }

}

exports.findAll = async (req, res, next) => {
    try{
        console.log(req.query)
        
        const result = {name: "Hola"}

        res.status(200).send(result)
    }catch(err) {
        next(err)
    }

}