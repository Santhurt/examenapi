import mysql from "mysql2/promise";
import { config } from "dotenv";
config();

const dbconn = await mysql.createConnection({
    host: process.env.HOST,
    database: process.env.DBNAME,
    user:process.env.DBUSER,
    password: process.env.DBPASS
})

try {
    await dbconn.connect();
    console.log("Conexion creada")
} catch (error) {
    
    console.log(error);
}

export default dbconn;
