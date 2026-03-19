import mongoose from "mongoose";

const productSchema =new mongoose.Schema({
    name: String,
    productId: String,
    price: Number,
    description: String,
    image: [
        {
            url: String,
            filename: String
        }
    ],
    category: String,
    stock: Number,
    seller: String,
    numOfReviews: Number,
    createdAt: Date
});

const Product = mongoose.model("Product", productSchema);

export default Product;