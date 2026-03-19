import mongoose from 'mongoose';

const orderSchema = mongoose.Schema({
    cartItems: Array,
    amount: Number,
    status: String,
    createdAt: Date,
});

const Order = mongoose.model('Order', orderSchema);

export default Order;