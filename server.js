const express = require('express')
const connectDB = require("./config/config")

const HeroRoutes = require ("./Routes/HeroRoutes.js")


const app = express();
connectDB();
app.use(express.json());

app.use("Hero/api", HeroRoutes);




app.use((err, req, res, next) => {
    console.error("/n" + err.stack);
    res.status(500).json({ error: "Ocorreu um erro no servidor"});
});

app.listen(3000 , () => console.log ('servidor rodando na porta 3000'));


