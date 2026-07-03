const mongosse = require('mongoose');

const connectDB = async () => {
    try {
        await mongosse.connect('mongodb://localhost:27017/guidadeheroisDB')
        console.log('mongoDB conectado!');
    }catch (err) {
        console.error('Erro ao conectar no mongoDB:' , err);
        process.exit(1);
    }
};

module.exports = connectDB;