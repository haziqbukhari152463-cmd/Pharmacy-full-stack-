const mongoose = require("mongoose");

const conn = mongoose.connect("mongodb://127.0.0.1:27017/pharmacy");

if(conn){
    console.log("db connected");
}
else{

    console.log("db not connected");
}