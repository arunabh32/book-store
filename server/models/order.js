const mongoose = require('mongoose');
const Schema = mongoose.Schema; 

const OrderSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required:true
    },
    items : [ { 
        
        book:{type : Schema.Types.ObjectId, ref: 'Book'},
        title:{type:String , required :true},
        price:{type :String , required : true},
        quantity:{type : Number , required : true}

    }
    ],
    totalprice :{
        type:Number ,
        required: true
    },
    status :{
        type :String ,
        enum :['pending', 'shipped' ,'delivered'],
        default:'pending'
    }

},{timestamps :true})//timestamp does ->help's in showing when created and when updated last; helps in keeping track 'last modified' info

module.exports = mongoose.model('Order',OrderSchema);