const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const {requireAuth , authorize} = require('../middleWare/auth');

router.get('/',requireAuth,async (req,res)=>{
    try {
        const books = await Book.find({});
        res.json(books);//populate with user
    }catch(err){
        console.log(err);
        res.status(500).json({message:'server error'});
    }
});
router.post('/',requireAuth, authorize('admin'), async (req,res)=>{
    try{
        const book = await Book.create(req.body);
        res.status(201).json(book);
    }catch (err) {
        res.status(400).json({message:'could not post the product'})
    }
});

router.put('/:id',requireAuth, authorize('admin'),async (req,res) =>{
    try{//findbyid and update config understanding?
        const book = await Book.findByIdAndUpdate(req.params.id, req.body,{new: true , runValidators:true });
        if(!book) return res.status(404).json({message :'Book not Found'});
        res.json(book);
    }
    catch(err){
        res.status(400).json({message: 'Update failed',error :err.message});
    }
});

router.delete('/:id', requireAuth,authorize('admin'),async(req,res)=>{
    try{
         const book = await Book.findByIdAndDelete(req.params.id);
         if(!book) return res.status(404).json({message :'Book not found'});
        res.json({message: 'Book deleted successfully'});
    }catch(err){
        res.status(400).json({message:'server error'});
    }
   
});

module.exports = router;