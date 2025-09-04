import mongoose from 'mongoose';
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('mongodb connected successfully!!!');
    }
    catch (err) {
        console.error(err, 'error connecting to mongodb');
        process.exit(1);
    }
}

export default connectDB