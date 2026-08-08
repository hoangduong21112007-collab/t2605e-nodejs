const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, function () {
    // Báo hiệu
    console.log("Server is running...");
});

// route
app.get("/", function (req, res) {
    // var data = {
    //     name: "Nguyen Hoang Duong",
    //     age: 18.5,
    // };
    // res.json(data);
    res.send("Hello World");
});
app.get("/about", function (req, res) {
    res.send("About us");
});