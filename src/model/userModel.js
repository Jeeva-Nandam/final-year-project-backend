import connectDB  from "../config/db.js";

export const findUserByEmail = async (email) => {
    const db = await connectDB();
    const [user] = await db.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    )
    return user[0]
}

export const createUser = async (user) => {
    const {firstName, lastName, email, password, phoneNumber} = user;
    const db = await connectDB();
    const [result] = await db.query(
        "INSERT INTO users (first_name, last_name, email, password, phone_number) VALUES (?,?,?,?,?)",
        [firstName, lastName, email, password, phoneNumber]
    )
    return result
}