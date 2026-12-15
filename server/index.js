const express = require('express');
require('dotenv').config()
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const bookRoutes = require('./routes/product')
const userRoutes = require('./routes/thor');
const cartRoutes = require('./routes/cartPath');
const orderRoutes = require('./routes/orderPath');
//jwt config 

const JWT_SECRET = process.env.JWT_SECRET ||'dart-kite';
const JWT_EXPIRE = Math.floor(Date.now() / 1000) + (10 * 60);



mongoose.connect('mongodb://localhost:27017/ReatUser')
.then(()=> console.log('connected'))
.catch( err => console.log('error',err))

const app = express();



app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.json());

//when i write api/books or api/thor ; what am i actually replacing like how does the program know the routes have been hit
app.use('/api/books',bookRoutes);
app.use('/api/user',userRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/orders', orderRoutes);


app.get('/',(req,res)=>{
    res.send('hello port 3000');
});


app.listen(3000, ()=>{
    console.log('port 3000');
});