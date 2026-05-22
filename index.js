const express = require("express");
const app = express();
const PORT = 5000;
const db = require("./server/config/db")
const seed = require('./server/config/seed')
const adminRoutes = require('./server/routes/adminRoutes')
const viewerRoutes = require('./server/routes/viewerRoutes')
const cors = require('cors')
app.use(express.static('server/public/'))

app.use(express.urlencoded({ extended: true }));

app.get("/",(req,res)=>{
    res.send("welcome");
})


app.use('/admin',adminRoutes)

app.use('/viewer',viewerRoutes)






app.listen(PORT, (error) => {
    if (error) {
      console.log("Error occurred in server connection", error);
    } else {
      console.log("Server is running");
    }
  });
