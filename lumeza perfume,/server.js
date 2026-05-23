const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(__dirname));



/* DATABASE */

let products = [];

let orders = [];



/* HOME PAGE */

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});



/* ADD PRODUCT */

app.post("/add-product", (req, res) => {

    const product = {

        name: req.body.name,
        price: req.body.price,
        image: req.body.image

    };

    products.push(product);

    res.json({

        message: "Product Added Successfully"

    });

});



/* GET PRODUCTS */

app.get("/products", (req, res) => {

    res.json(products);

});



/* PLACE ORDER */

app.post("/place-order", (req, res) => {

    const order = {

        customer: req.body.customer,
        product: req.body.product,
        amount: req.body.amount,
        status: "Pending"

    };

    orders.push(order);

    res.json({

        message: "Order Placed Successfully"

    });

});



/* GET ORDERS */

app.get("/orders", (req, res) => {

    res.json(orders);

});



/* UPDATE STATUS */

app.post("/update-status", (req, res) => {

    const index = req.body.index;

    const status = req.body.status;

    if (orders[index]) {

        orders[index].status = status;

        res.json({

            message: "Status Updated"

        });

    } else {

        res.json({

            message: "Order Not Found"

        });

    }

});



/* START SERVER */

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});