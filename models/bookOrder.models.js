const mongoose = require("mongoose");

const bookOrderSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    quantity:{
        type:String,
        required:true,
    },
    address:{
        type:String,
        required:true,
    }
})

const BookOrder = mongoose.model("BookOrder", bookOrderSchema);
module.exports = BookOrder;