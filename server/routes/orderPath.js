const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Book = require('../models/Book');
const Order = require('../models/order');

const {requireAuth} = require('../middleWare/auth');

//checkout 

router.post('/',requireAuth , async (req,res)=>{
    try{   
        //Get the users cart 
        const cart = await Cart.findOne({user :req.user._id}).populate('items.book','title price stock');
        console.log(cart)
        if(!cart || cart.items.length === 0){
            return res.status(400).json({message:'Cart is Empty'});
        }
        let orderItems =[];
        let totalPrice = 0;
     

        //looping through the cart items and reducing the stock 
         for(const item of cart.items){
            console.log(item);
        }
        for(let item of cart.items) {
            const updatedBook = await Book.findOneAndReplace(
                {_id :item.book._id , stock :{$gte : item.quantity} },//condition
                {$inc : {stock: -item.quantity}},//action
               { returnDocument: 'after' }
            );
            if (!updatedBook) {
                return res.status(400).json({
                    message : `not enough stock for ${item.book.title},order failed`
                });

            }  
            orderItems.push({
                book :item.book._id,
                title: item.book.title,
                price : item.book.price,
                quantity: item.quantity
            });
        }
        const order = new Order({
            user:req.user._id,
            items: orderItems,
           totalprice: cart.totalprice,
           
        });
        await order.save();

        cart.items =[];
        cart.totalPrice = 0 ; 
        await cart.save();
        res.status(201).json(order)

    }catch(err){

        console.log(err)
        res.status(500).json({message:'server error'})
}}
);
router.get('/',async( req,res)=>{
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }

});
module.exports = router ;
