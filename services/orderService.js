const{
    userOrders,
    duplicateOrders,
    getNextOrderId
} = require ("../utlils/memoryStore");

function cleanOldEntries(arr)
{
    const now = Date.now();
    return arr.filter(ts => now - ts < 60000);
}

exports.placeOrder = ({userId, productId,quantity}) => {
    const now = Date.now();

    if(!userId || !productId || quantity < 1 ||quantity )
    {
        return {status: 400 , data:{error :"Invalid quantity"}};
    }

    let timestamps = userOrders.get(userId) || [];
    timestamps = cleanOldEntries(timestamps);

    if(timestamps.length >= 5) {
        return {
            status :429,
            data : {
                error:"Order limit exceeded. Try again later."}
            };
        }

        const dupKey = `${userId}_${productId}`;
        const lastOrdertime = duplicateOrders.get(dupKey);

        if(lastOrdertime && now - lastOrdertime < 60000)
        {
            return{
                status : 400,
                data : {error : "Duplicate order within minute"}
            };
        }

        timestamps.push(now);
        userOrders.set(userId,timestamps);
        duplicateOrders.set(dupKey,now);

        return{
            status : 201,
            data:{
                orderId: getNextOrderId(),
                message : "Order placed successfully"
            }
        };
    };

