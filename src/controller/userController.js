import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser } from "../model/userModel.js";

// Register user

// export const registerUser = async (req, res) => {
//     try{
//         const {firstName, lastName, email, password, phoneNumber} = req.body;
//         const userExists = await findUserByEmail(email);
//         if (userExists) {
//             return res.status(400).json({ message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);

//         await createUser({
//             first_name : firstName,
//             last_name : lastName,
//             email,
//             password: hashedPassword,
//             phone_number : phoneNumber
//         });

//         res.status(201).json({ message: "User registered successfully" });
//     }catch (err){
//         res.status(500).json({message : "Internal server error"})
//     }
// }

export const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password, phoneNumber } = req.body;

        const userExists = await findUserByEmail(email);
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await createUser({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            phoneNumber
        });

        res.status(201).json({ message: "User registered successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
};


// login user
export const loginUser = async (req, res) => {
    try{
        const {email, password} = req.body;

    const userEmail = await findUserByEmail(email);
    if (!userEmail) {
            return res.status(404).json({ message: "User not found" });
        }
    const passwordMatch = await bcrypt.compare(password, userEmail.password)
    if (!passwordMatch){
        return res.status(404).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign(
        {id : userEmail.id},
        process.env.JWT_SECRET ,  
        // the above later add in env file as process.env.JWT_SECRET
        {expiresIn : '1d'}  
    )
    res.json({
    token,
    user: {
        id: userEmail.id,
        email: userEmail.email,
        firstName: userEmail.first_name
    }
});
    }
    catch(err) {
        console.log(err)
    }
}