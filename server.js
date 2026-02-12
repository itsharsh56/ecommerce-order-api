const express = require("express");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());

app.use("/orders", orderRoutes);

// app.get("/",(req,res) =>{
//     res.send("server working")
// });

app.listen(3000, () => {
    console.log("Server running on port 3000");
});