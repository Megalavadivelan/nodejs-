const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017")

.then(()=>{
    console.log("database connected!!");
})
.catch((error)=>{
    console.log(Error,"Error while connecting to DB")
})

module.exports = mongoose.connection;