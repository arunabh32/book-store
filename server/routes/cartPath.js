const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Cart = require('../models/Cart');
const Book = require('../models/Book');
const {requireAuth } = require('../middleWare/auth');


//Add to Cart 
router.post('/',requireAuth, async (req,res)=>{
    try{
         const products = Array.isArray(req.body) ? req.body : [req.body];
        
        if (products.length === 0) {
            return res.status(400).json({ message: 'No items provided' });
        }
       
     
        let cart = await Cart.findOne({user: req.user._id })
        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [], totalPrice: 0 });
        }
       
       

      for(const product of products){
        const{bookId,quantity} = product
      
        //we use book id as we send the book id to the cart?

        const book = await Book.findById(bookId);
        //console.log(book.title);
        if(!book) return res.status(404).json({message : 'Book not found'})
        if(book.stock < quantity) return res.status(400).json({message : 'Not enough'})
       // let cart = await Cart.findOne({user: req.user._id })
        if(!cart){
        cart = new Cart({user: req.user._id, items: []});
        }

        const itemI = cart.items.find( item => item.book.toString() === bookId);

        if(itemI){
            itemI.quantity += quantity;
        }else{
            cart.items.push({book: bookId, quantity});
            
        }
        cart.totalPrice += (book.price * quantity); 
     }
        console.log("the cart object is : ",cart)
        await cart.save();
        await cart.populate('items.book', 'title price');
    
        res.json(cart)
  

    }
catch(err){
    console.log(err);
        return res.status(404).json({message:`server had ${err}`})
    }
});

// cart display 

router.get('/', requireAuth, async (req,res)=>{
    try{
        const cart = await Cart.findOne({user : req.user._id}).populate('items.book',)
        console.log(cart)
        if(!cart) return res.json({items :[], total:0});

        const total = cart.items.reduce((sum, item)=>{
            return sum + (item.book.price * item.quantity);//frequency counter
        },0);

        res.json({cart, total});
    }catch(err){
        console.log(err)
        res.status(500).json({message:'server error'});

    }
});

module.exports = router ;