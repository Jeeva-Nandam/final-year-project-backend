import mysql from "mysql2/promise";

const connectDB = async () => {
    try {
        const connection =await mysql.createConnection({
        host : "localhost",
        user : "root",
        password : "Jeevanandam",
        database : "cash_scope"
    })
    console.log("Mysql connected successfully");
    return connection

    }catch (err) {
        console.error("MySQL connection failed ❌");
        console.error(err.message);
        process.exit(1);
    }
    
}

export default connectDB