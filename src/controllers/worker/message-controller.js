exports.create = async (req, res, next) => {
  try {
    console.log(req.body)

    const result = { name: "Noemi" }

    res.status(200).send(result)
  } catch (err) {
    next(err)
  }
}