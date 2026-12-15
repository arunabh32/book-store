const mongoose = require('mongoose');

const Schema = mongoose.Schema;

cartSchema = new Schema({
    user:{
        type: Schema.Types.ObjectId,
        ref:'User',
        required : true,
        unique :true //each user can possess only one cart
    },
    items : [
        {//why choose books instead of products or something 
            book : {
                type : Schema.Types.ObjectId,
                ref:'Book',
                required :true
            },quantity :{
                type :Number,
                required :true,
                min:1 ,
                default:1

            }
            
        }
    ]
},  {timestamps : true});

module.exports = mongoose.model ( 'Cart' ,cartSchema);