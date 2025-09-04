import ratelimit from "../config/upstash.js"
const rateLimiter = async (req, res, next) => {
    try {
        const { success } = await ratelimit.limit("my-limit-key");
        if (!success) {
            res.status(429).json({ message: 'too many request please try again later'});
        } 
        next()
    }
    catch (err) {
        console.error(err);
        next();
    }
}
export default rateLimiter