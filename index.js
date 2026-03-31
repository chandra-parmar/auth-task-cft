const express = require('express')
const app = express()
const port = 5000
const dbConnect = require('./config/database')


dbConnect()

//middlewares
app.use(express.json())


//route mounting
const user = require('./routes/user')
app.use('/api/',user)


app.listen(port,()=>{
    console.log("server is listeing to port ",+port)

})