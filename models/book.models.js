const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    imageUrl:{
        type:String,
        required:true,
    },
    genre:{
        type:String,
        required:true,
    },
    rating:{
        type:Number,
        required:true,
    },
    detailedTitle:{
        type:String,
        required:true,
    },
    details:{
        type:String,
        required:true,
    },
    author:{
        type:String,
        required:true,
    },
    addedToWishlist:{
        type:Boolean,
        required:true,
    },
    addedToCart:{
        type:Boolean,
        required:true,
    },
    quantity:{
        type:Number,
        min:0,
        required:true,
    }
})

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;