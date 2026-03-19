import Order from "../models/orderModel.js";

const postOrder = async (req, res, next) => {
    const cartItems = req.body;
    const amount = cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0);
    const status = 'pending';
    const createdAt = new Date();

    console.log(amount);

    const order = await Order.create({ cartItems, amount, status, createdAt });

    res.status(200).json({
        success: true,
        message: 'Order placed successfully',
        order
    });
}

const getAllOrders = async (req, res, next) => {
    const orderDetails = await Order.find({});
    res.status(200).json({
        success: true,
        message: 'Orders fetched successfully',
        orderDetails
    });
}

export { postOrder, getAllOrders };