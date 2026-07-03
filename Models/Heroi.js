const mongoose = require('mongoose');

const gamesSchema = new mongoose.Schema({
    Nome:   { type: String, require: [true ,"0 nome e obrigatorio"], minlength: [1, "o nome deve ter pelo menos 1 caracteres"] },
    Classe: { type: String, require: [true ,"0 classe do heroi e obrigatoria"], minlength: [1, "a classe deve ter pelo menos 1 caracteres"] },
    Raca:   { type: String, require: [true ,"0 raça e obrigatoria"], minlength: [1, "a raça deve ter no pelo menis 1 caracteres" ]  },
    Nivel:  { type: Number, require: [] },
   

});

const Hero = mongoose.model('Hero',gamesSchema);

module.exports = Hero
