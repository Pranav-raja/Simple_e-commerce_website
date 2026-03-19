import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import productRouter from './routes/product.js';
import orderRouter from './routes/order.js';
import databaseConnection from './config/databaseConnection.js';
import cors from 'cors';

const app = express();
dotenv.config({ path: path.resolve(process.cwd(), 'config/config.env') });
const PORT = process.env.PORT;

databaseConnection();

app.use(express.json());
app.use(cors());
app.use('/api/v1', productRouter);
app.use('/api/v1', orderRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
