const userOrders = new Map();
const duplicateOrders = new Map();
let orderCounter = 1;

module.exports = {
    userOrders,
    duplicateOrders,
    getNextOrderId: () => `ORD_${String(orderCounter++).padStart(3,"0")}`
};