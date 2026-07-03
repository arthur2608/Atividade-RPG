const Hero = require("../../Models/Hero");

const createhero = async (req, res, next) => {
    try {
        const { Nome,Classe,Raca,Nivel } = req.body
        const newhero = new Hero({ Nome,Classe,Raca,Nivel });
        await newhero.save();
        res.status(201).json(newhero);
    } catch (err) {
        next(err);
    }
};

const getAllHero = async (_req,res, next) => {
    try{
        const hero = await Hero.find();
        res.json(hero);
    }catch (err) {
       next(err);
    }

};

const getAllHeroID =  async (req, res, next) => {
    try {
        const { id } = req.params;
        const hero = await heroi.findById(id);

        if (!heroi){
            return res.status(404).json({ error: " heroi nao encontrado "});
        }

        res.json(heroi);
    } catch (err) {
      next(err);
    }
};

const UpdateAllheroID = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const options = { new: true, runValidators: true };

        const updatehero = await Games.findByIdAndUpdate(id, updates, options);
        if(!updatehero) {
            return res.status(404).json({ error: "heroi nao encontrado"});
        }

        res.json(updategame);
    } catch (err) {
       next(err);
    }
};

const DeleteAllheroID = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleteHero = await Hero.findByIdAndDelete(id)
        if (!deleteHero){
            return res.status(404).json({ error: "heroi nao encontrado"})

        }
        res.json({ Message: `Hero "${deleteHeroi.titulo}" excluido com sucesso`});
    } catch (error) {
        next(err);
    }
};


module.exports = {
    createHero,
    getAllHero,
    getAllheroID,
    UpdateAllheroID,
    DeleteAllheroID
};