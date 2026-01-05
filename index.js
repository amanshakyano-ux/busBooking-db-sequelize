const express = require('express')
const db = require("./utils/db-connection")
 
const app = express()

const userRoutes = require('./routes/userRouter')
const busRoutes = require('./routes/busRouter')
const bookingRoutes = require('./routes/bookingRouter')      //as task mentioned only models are there
const paymentRoutes = require('./routes/paymentRouter')      //only ^
app.use(express.json())
app.use("/users",userRoutes)
app.use("/buses",busRoutes)
// app.use("/bookings",bookingRoutes)
// app.use("/payments",paymentRoutes)


db.sync()
   .then(()=>{
     app.listen(3000,(err)=>{
        console.log("server is running")
     })
   })
   .catch((err)=>{
    console.log(err);
   })



