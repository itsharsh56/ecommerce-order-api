const orderService = require("../services/orderService");

exports.createOrder = (req, res) => {
    const result = orderService.placeOrder(req.body);
    res.status(result.status).json(result.data);
};