import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser } from "../model/userModel.js";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ message: "No token provided" });
    }

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    const { email, given_name, family_name } = payload;

    let user = await findUserByEmail(email);

    if (!user) {
      await createUser({
        firstName: given_name,
        lastName: family_name || "",
        email,
        password: "GOOGLE_AUTH",
        phoneNumber: "0000000000"
      });

      user = await findUserByEmail(email);
    }

    const jwtToken = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET , 
      { expiresIn: "1d" }
    );

    res.status(200).json({
      token: jwtToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name
      }
    });

  } catch (error) {
    console.error("Google auth error:", error);
    res.status(401).json({ message: "Google authentication failed" });
  }
};
