import express from 'express';
import { getAllProducts, getSingleProduct } from '../controllers/productControllers.js';

const productRouter = express.Router();

// @route   GET /api/v1/products
// @desc    Get all products
// @access  Public
productRouter.get('/products', getAllProducts);

// @route   GET /api/v1/product/:id
// @desc    Get single product
// @access  Public
productRouter.get('/product/:id', getSingleProduct);

export default productRouter;