import User from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const generateToken = (id) => { return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d', }) }

export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'please fill all fields' });
        }


        const userexits = await User.findOne({ email });
        // check if user already has an account
        if (userexits) {
            return res.status(400).json({ message: 'user already exits' })
        }
        //  hash password
        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password, salt);

        // create user/register user 
        const user = await User.create({
            username,
            email,
            password: hashedpassword,
           
        })

        if (!user) {
            return res.status(400).json({ message: 'something went wrong creating/registering your accout' })
        }
        if (user) {
            res.status(200).json({
                id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id)
            });
        }

    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });

    }


}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'please fill all fields' })
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'user not found' })

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'invalid credentials' });

        res.status(200).json({
            id: user._id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id)
        })
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });

    }


}

