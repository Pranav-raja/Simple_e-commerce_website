import express from 'express';
import { getAllOrders, postOrder } from '../controllers/orderControllers.js';

const orderRouter = express.Router();

// @route   GET /api/v1/orders
// @desc    Get all orders
// @access  Public
orderRouter.get('/orders', getAllOrders)

// @route   POST /api/v1/orders
// @desc    Place an order
// @access  Public
orderRouter.post('/order', postOrder);

export default orderRouter;