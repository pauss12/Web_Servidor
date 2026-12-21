const mongoose = require('mongoose')

const dbConnect = () => {

    const db_uri = process.env.DB_URI

    mongoose.set('strictQuery', false)

    try {

        // runtimeAdapters: mongoose 9 (driver 7) carga 'os' con import() dinamico, que Jest no soporta.
        mongoose.connect(db_uri, { runtimeAdapters: { os: require('os') } })
    }
    catch (error) {

        console.err("Error conectando a la BD:", error)
    }

    //Listen events
    mongoose.connection.on("connected", () => console.log("Conectado a la BD"))
}

module.exports = dbConnect