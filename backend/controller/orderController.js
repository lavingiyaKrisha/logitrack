const orderModel = require("../model/orderModel")


//create order
const createOrder = async(req,res) =>{

   try {
    const { customerName, product, destination } = req.body;

    if (!customerName || !product || !destination) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const addOrder = await Order.create({
      customerName,
      product,
      destination
    });

    res.status(201).json({
      message: "Order created successfully",
      data: addOrder
    });

  } catch (error) {
    res.status(500).json({
      message: "Cannot create order",
      error: error.message
    });
  }
}

//all order
const getAllOrder = async(req,res)=>{
    try{
        const foundOrder = await orderModel.find();
        res.status(200).json({
            message:"Orders retrieved successfully",
            data:foundOrder
        })
    }catch(err){
          res.status(500).json({
            message: "Error retrieving orders", error: err.message
        });
    }
};

//get order by ID
const getOrderById = async(req,res)=>{
    try{
        const orderId = await orderModel.findById(req.params.id) 
        if(!orderId)
        {
            return res.status(404).json({
                message:"Order not found"
            })
        }

        res.status(200).json({ 
            message: "Order retrieved successfully",
            data: orderId });
    }catch(err){
        res.status(500).json({ 
            message: "Error retrieving order", 
            error: err.message });
    }
}

// UPDATE ORDER STATUS
const updateOrderStatus = async(req,res)=>{
    try{
        const updatedOrder = await orderModel.findByIdAndUpdate(req.params.id,req.body,{new:true})

        if (!updatedOrder){
            return res.status(404).json({ 
                message: "Order not found" 
            });
        }

    res.status(200).json({
        message: "Order updated successfully", 
        data: updatedOrder 
    });
    }catch(err){
        res.status(500).json({ 
            message: "Error updating order", 
            error: err.message
        });
    }
}

// DELETE ORDER
const deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
        return res.status(404).json({ 
            message: "Order not found" 
        });
    }

    res.status(200).json({ 
        message: "Order deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
        message: "Error deleting order", 
        error: err.message 
    });
  }
};
module.exports= {
    createOrder,
    getAllOrder,
    getOrderById,
    updateOrderStatus,
    deleteOrder
}