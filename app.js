// 

const express = require("express");
const db = require("./src/database/config");

const app = express();

db.on("open", () => {
    app.listen(8080, () => {
        console.log("Server is running on port 8080");
    });
});

db.on("error", () => {
    console.log("Error connecting to database");
});