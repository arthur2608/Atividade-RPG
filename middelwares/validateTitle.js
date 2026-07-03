const validateTitle = (req, res, next) => {
    const {Nome,Classe,Raca,Nivel } = req.body

    if (!Nome || typeof Nome !== "string" || Nome.length < 3 ) {
        return res 
            .status(400)
            .json({ error: "Colocou coisa errada no titulo ai em..."})
    }
    next();
}

module.exports = validateTitle;