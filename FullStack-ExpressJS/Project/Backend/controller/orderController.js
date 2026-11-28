const Orders = require('../model/orderModel')
const Razorpay = require('razorpay')
const crypto = require('crypto')
const Products = require('../model/productModel')


const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

const createOrder = async (req, res) => {
    try {
        const { productId, name, email, phone, address } = req.body
        const product = await Products.findById(productId)
        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        }
        const order = await razorpay.orders.create({
            amount: product.productPrice * 100,
            currency: "INR",
        })
        await Orders.create({
            productId,
            totalAmount: product.productPrice,
            razorpayOrderId: order.id,
            name,
            email,
            phone,
            address
        })
        res.status(201).json({ order, key: process.env.RAZORPAY_KEY_ID })
    } catch (error) {
        console.log(error);

    }
}

const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body
        console.log(razorpay_order_id);
        
        const sign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex')
        if (sign !== razorpay_signature) {
            return res.status(400).json({ message: "Invalid signature" })
        }
        await Orders.findOneAndUpdate(
            {razorpayOrderId: razorpay_order_id },
            {
                paymentId: razorpay_payment_id,
                status: "paid"
            },
            {new:true}
        ) 
        
        res.status(200).json("Payment Successfully")
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
}


module.exports = { createOrder, verifyPayment }