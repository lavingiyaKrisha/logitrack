const routes = require("express").Router();
const orderController = require("../controller/orderController")
routes.post("/orders",orderController.createOrder)
routes.get("/orders",orderController.getAllOrder)
routes.get("/orders/:id",orderController.getOrderById)
routes.put("/orders/:id",orderController.updateOrderStatus)
routes.delete("/orders/:id",orderController.deleteOrder)

module.exports = routes;
