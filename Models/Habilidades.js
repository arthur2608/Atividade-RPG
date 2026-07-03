const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    Nome:            { type: String, require: [true ,"0 nome da abilidade obrigatoria"], minlength: [1, "o nome deve ter pelo menos 1 caracteres"] },
    Tipo:            { type: String, require: [true ,"0 tipo da abilidade e obrigatoria"], minlength: [1, "a classe deve ter pelo menos 1 caracteres"] },
    Descriçao:       { type: String, require: [true ,"0 descriçao da abilidade obrigatoria"], minlength: [1, "a raça deve ter no pelo menos 1 caracteres" ]  },
    NivelNecessario: { type: Number, require: [] },
});

const skill = mongoose.model('skill',skillSchema);

module.exports = skill