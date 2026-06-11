const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
    houseNo:{
        type:Number,
        required:true,
    },
    area:{
        type:String,
        required:true,
    },
    street:{
        type:String,
        required:true,
    },
    city:{
        type:String,
        required:true,
    },
    state:{
        type:String,
        required:true,
    },
})

const Address = mongoose.model("Address", addressSchema);
module.exports = Address;