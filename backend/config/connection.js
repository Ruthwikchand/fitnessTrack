const mongoose = require("mongoose");

const ConnectDB = async()=>{
    try{
      const conn =  await mongoose.connect(process.env.MONGO_URL);
      console.log("Connected to MongoDB")
    }catch(error){
        console.log(error)
    }
}

module.exports = ConnectDB;