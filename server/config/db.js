const mongoose = require('mongoose')

mongoose.connect("mongodb://127.0.0.1:27017/InfoNest")
.then(()=>{
    console.log("successfully connected with Database");
    
})
.catch((err)=>{
    console.log("Error in DB Connection", err);
    
})