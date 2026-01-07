const mongoose = require("mongoose");
const schema = mongoose.Schema;
const orderModel = new schema ({
    customerName:{
        type:String,
        require:true
    },
    product:{
        type:String,
        require:true
    },
    destination:{
        type:String,
        require:true
    },
    status:{
        type:String,
        enum:["CREATED", "PICKED", "IN_TRANSIT", "DELIVERED"],
        default:"CREATED"
    }
});

module.exports = mongoose.model("order",orderModel)