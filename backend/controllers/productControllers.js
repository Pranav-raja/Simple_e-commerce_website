import Product from "../models/productModel.js";

const getAllProducts = async (req, res, next) => {
    const products = await Product.find({});
    res.status(200).json({
        success: true,
        message: 'Products fetched successfully',
        products
    });
}

const getSingleProduct = async (req, res, next) => {
    try{
        const productData = await Product.findById(req.params.id);
        res.status(200).json({
            success: true,
            message: 'Single product fetched successfully',
            productData
        });
    }catch(error){
        res.status(404).json({
            success: false,
            message: 'Product not found',
            error: error.message
        });
    }
}

export { getAllProducts, getSingleProduct };