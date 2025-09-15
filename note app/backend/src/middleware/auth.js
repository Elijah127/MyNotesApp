import jwt from "jsonwebtoken";
import User from "../model/user.js";



const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {

            token = req.header("Authorization")?.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await User.findById(decoded.id).select('-password');

            next();

        } catch (err) { console.error(err); res.status(401).json({ message: 'not authorized' }) }
        if (!token) { res.status(401).json({ message: 'not authorized no token' }) }
    } else {
        res.status(401).json({ message: 'not authorized no token' });

    }
}

export default protect

