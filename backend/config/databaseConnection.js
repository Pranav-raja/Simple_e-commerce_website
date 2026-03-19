import mongoose from 'mongoose';


const databaseConnection = () => {
    mongoose.connect(process.env.MONGO_URI)
        .then((connect) => {
            console.log("Connected to MongoDB at host:" + connect.connection.host);
        })
        .catch((err) => {
            console.log("Error connecting to MongoDB:", err);
        });
}

export default databaseConnection;