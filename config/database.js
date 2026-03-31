const mongoose = require('mongoose')

const dbConnect = async ()=>{
    try{

      await mongoose.connect("mongodb://127.0.0.1:27017/authenticationdatabase")
      console.log("database connected successfully")

    }catch(err)
    {
        console.log("database connection failed")
    }
}

module.exports = dbConnect